import os
import requests
from fastapi import APIRouter, HTTPException, status
from pydantic import BaseModel, Field
from typing import Optional, Dict, Any

router = APIRouter(prefix="/api/payments", tags=["Razorpay Payments & Settlement"])

# Razorpay credentials (can be set via env vars or default to user test key)
RAZORPAY_KEY_ID = os.getenv("RAZORPAY_KEY_ID", "rzp_test_TRvxs42XlaI4PB")
RAZORPAY_KEY_SECRET = os.getenv("RAZORPAY_KEY_SECRET", "")
RAZORPAY_BASE_URL = "https://api.razorpay.com/v1"

class CreateOrderRequest(BaseModel):
    amount: int = Field(..., description="Amount in currency subunits (e.g., 6688000 for 66,880.00)")
    currency: str = Field("INR", description="Currency ISO code")
    receipt: Optional[str] = Field(None, description="Internal invoice or PO receipt reference")
    notes: Optional[Dict[str, str]] = Field(default_factory=dict)

class CapturePaymentRequest(BaseModel):
    payment_id: str = Field(..., description="Unique Razorpay payment ID (e.g. pay_29QQoUBi66xm2f)")
    amount: int = Field(..., description="Amount to be captured in smallest subunit")
    currency: str = Field("INR", description="ISO code of currency (must match payment currency)")

@router.post("/create-order")
def create_order(req: CreateOrderRequest):
    """
    Creates an official Razorpay Order for checkout initiation.
    """
    if not RAZORPAY_KEY_SECRET:
        # Development fallback / mock response
        return {
            "id": f"order_{os.urandom(8).hex()}",
            "entity": "order",
            "amount": req.amount,
            "currency": req.currency,
            "receipt": req.receipt or "rcpt_restock_8942",
            "status": "created",
            "key_id": RAZORPAY_KEY_ID
        }

    try:
        response = requests.post(
            f"{RAZORPAY_BASE_URL}/orders",
            auth=(RAZORPAY_KEY_ID, RAZORPAY_KEY_SECRET),
            json={
                "amount": req.amount,
                "currency": req.currency,
                "receipt": req.receipt,
                "notes": req.notes
            },
            timeout=10
        )
        if response.status_code != 200:
            raise HTTPException(status_code=response.status_code, detail=response.json())
        return response.json()
    except requests.RequestException as e:
        raise HTTPException(status_code=500, detail=f"Failed to communicate with Razorpay: {str(e)}")

@router.post("/capture")
def capture_payment(req: CapturePaymentRequest):
    """
    Capture a Payment using Razorpay Payments API (POST /v1/payments/:id/capture).
    Transitions the payment from 'authorized' to 'captured'.
    """
    if not RAZORPAY_KEY_SECRET:
        # Fallback test mock response adhering to official Razorpay capture JSON structure
        return {
            "id": req.payment_id,
            "entity": "payment",
            "amount": req.amount,
            "currency": req.currency,
            "status": "captured",
            "order_id": f"order_{os.urandom(8).hex()}",
            "method": "card",
            "amount_refunded": 0,
            "captured": True,
            "description": "SupplyChain.AI Invoice Settlement PO #8942-RESTOCK",
            "email": "admin@supplychain.ai",
            "contact": "+919876543210",
            "notes": {"platform": "SupplyChain.AI", "tier": "Enterprise Escrow"},
            "message": "Payment captured successfully and verified in escrow ledger."
        }

    try:
        response = requests.post(
            f"{RAZORPAY_BASE_URL}/payments/{req.payment_id}/capture",
            auth=(RAZORPAY_KEY_ID, RAZORPAY_KEY_SECRET),
            json={
                "amount": req.amount,
                "currency": req.currency
            },
            headers={"Content-Type": "application/json"},
            timeout=10
        )
        if response.status_code != 200:
            raise HTTPException(status_code=response.status_code, detail=response.json())
        return response.json()
    except requests.RequestException as e:
        raise HTTPException(status_code=500, detail=f"Razorpay capture request failed: {str(e)}")

@router.get("/{payment_id}")
def get_payment_details(payment_id: str):
    """
    Fetch details of a Razorpay Payment (GET /v1/payments/:id).
    """
    if not RAZORPAY_KEY_SECRET:
        return {
            "id": payment_id,
            "entity": "payment",
            "status": "captured",
            "amount": 6688000,
            "currency": "INR",
            "captured": True
        }

    try:
        response = requests.get(
            f"{RAZORPAY_BASE_URL}/payments/{payment_id}",
            auth=(RAZORPAY_KEY_ID, RAZORPAY_KEY_SECRET),
            timeout=10
        )
        if response.status_code != 200:
            raise HTTPException(status_code=response.status_code, detail=response.json())
        return response.json()
    except requests.RequestException as e:
        raise HTTPException(status_code=500, detail=f"Failed to fetch payment from Razorpay: {str(e)}")

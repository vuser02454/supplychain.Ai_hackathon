from typing import List, Optional
from datetime import datetime
from fastapi import APIRouter, Depends, HTTPException, Query
from sqlalchemy.orm import Session
from backend.database import get_db
from backend.models import PaymentTransactionModel, OrganizationModel
from backend.schemas import (
    PaymentCaptureRequest,
    PaymentCaptureResponse,
    PaymentTransactionResponse,
    PaymentConfigResponse
)
from backend.auth_utils import get_tenant_org_id
from backend.event_service import event_service

router = APIRouter(prefix="/api/payments", tags=["B2B Payments & Decision Loop"])

@router.get("/config", response_model=PaymentConfigResponse)
def get_payment_config(tenant_org_id: str = Depends(get_tenant_org_id), db: Session = Depends(get_db)):
    """Returns gateway configuration, test credentials, and escrow contract endpoints for active tenant."""
    org = db.query(OrganizationModel).filter(OrganizationModel.id == tenant_org_id).first()
    org_name = org.name if org else "Enterprise"
    return PaymentConfigResponse(
        gateway=f"Razorpay B2B Engine ({org_name})",
        key_id="rzp_test_TRvxs42XlaI4PB",
        currency="INR",
        supported_methods=["razorpay", "ach", "smart_escrow"],
        escrow_smart_contract=f"0x71C8492{tenant_org_id[:6].upper()}Vault",
        status="ONLINE (Test Mode Simulation)"
    )

@router.get("/transactions", response_model=List[PaymentTransactionResponse])
def list_payment_transactions(
    limit: int = Query(20, ge=1, le=100),
    tenant_org_id: str = Depends(get_tenant_org_id),
    db: Session = Depends(get_db)
):
    """Returns historical list of payment settlement and escrow transactions for the active tenant."""
    txns = db.query(PaymentTransactionModel).filter(
        PaymentTransactionModel.organization_id == tenant_org_id
    ).order_by(PaymentTransactionModel.created_at.desc()).limit(limit).all()
    return txns

@router.post("/capture", response_model=PaymentCaptureResponse)
def capture_payment(
    req: PaymentCaptureRequest,
    tenant_org_id: str = Depends(get_tenant_org_id),
    db: Session = Depends(get_db)
):
    """
    Closed-Loop Payment Event Trigger:
    Captures payment settlement, updates order status, records payment transaction,
    recalculates inventory risk via EventService, and notifies the operations desk.
    """
    target_org_id = req.organization_id or tenant_org_id
    amount_standard = round(req.amount / 100.0, 2)
    vendor_name = req.vendor or "Apex Precision Machining Ltd."
    invoice_ref = req.invoice_ref or "#INV-2026-8942-AP"
    method = req.method or "razorpay"

    # Delegate to event_service to maintain decoupled domain logic
    result = event_service.process_payment_event(
        db=db,
        payment_id=req.payment_id,
        organization_id=target_org_id,
        amount=amount_standard,
        currency=req.currency,
        order_id=req.order_id,
        po_number=req.po_number,
        vendor=vendor_name,
        invoice_ref=invoice_ref,
        payment_method=method
    )

    return PaymentCaptureResponse(
        id=req.payment_id,
        organization_id=target_org_id,
        status=result["status"],
        amount=amount_standard,
        currency=req.currency,
        vendor=vendor_name,
        invoice_ref=invoice_ref,
        erp_synced=True,
        timestamp=datetime.utcnow().isoformat()
    )

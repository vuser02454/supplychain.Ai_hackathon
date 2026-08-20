from pydantic import BaseModel, Field
from typing import List, Optional, Any
from datetime import datetime

# Organization Schemas
class OrganizationBase(BaseModel):
    id: str
    name: str
    domain: str
    industry: str
    country: str = "India"
    logo_url: Optional[str] = None
    is_active: bool = True

class OrganizationResponse(OrganizationBase):
    created_at: Optional[datetime] = None
    class Config:
        from_attributes = True

class OrganizationSearchItem(BaseModel):
    id: str
    name: str
    domain: str
    industry: str
    country: str
    logo_url: Optional[str] = None
    is_active: bool = True

class OrganizationSearchResponse(BaseModel):
    query: str
    total: int
    organizations: List[OrganizationSearchItem]

# User Schemas
class UserBase(BaseModel):
    email: str
    name: str
    role: Optional[str] = "VP of Global Logistics"
    avatar: Optional[str] = None
    organization_id: str

class UserLoginRequest(BaseModel):
    organization_id: str
    email: str
    password: Optional[str] = None
    auth_type: Optional[str] = "password" # password, sso, passkey

class UserResponse(UserBase):
    id: int
    authenticated: bool = True
    token: Optional[str] = None
    organization: Optional[OrganizationResponse] = None
    class Config:
        from_attributes = True

# Order Schemas
class TimelineStep(BaseModel):
    time: str
    title: str
    desc: str
    done: bool

class OrderCreate(BaseModel):
    item: str
    sku: str
    supplier: str
    origin: Optional[str] = "Shenzhen, CN"
    destination: Optional[str] = "Chicago Hub (ORD-3)"
    carrier: Optional[str] = "DHL Global Express"
    eta: Optional[str] = "Oct 29, 2026"
    value: Optional[str] = "$120,000"
    priority: Optional[str] = "High"
    organization_id: Optional[str] = None

class OrderResponse(BaseModel):
    id: str
    organization_id: str
    item: str
    sku: str
    supplier: str
    origin: str
    destination: str
    carrier: str
    status: str
    status_color: str
    eta: str
    progress: int
    value: str
    priority: str
    timeline: Optional[List[TimelineStep]] = []
    class Config:
        from_attributes = True

# Inventory Schemas
class InventoryItemBase(BaseModel):
    sku: str
    organization_id: str
    name: str
    category: str
    warehouse: str
    on_hand: int
    min_safety: int
    incoming: int
    unit_cost: str
    turnover: str
    status: str
    status_color: str

class InventoryItemResponse(InventoryItemBase):
    class Config:
        from_attributes = True

# Supplier Schemas
class SupplierResponse(BaseModel):
    id: str
    organization_id: str
    name: str
    location: str
    category: str
    vetted: bool
    otif: str
    defect_rate: str
    trust_score: int
    active_contracts: int
    lead_time_days: int
    avatar: str
    class Config:
        from_attributes = True

# Restock Approval Schemas
class VendorQuote(BaseModel):
    vendor: str
    price: str
    leadTime: str
    reliability: str
    selected: bool

class RestockApprovalResponse(BaseModel):
    id: str
    organization_id: str
    po_number: str
    sku: str
    item: str
    qty: int
    total_cost: str
    unit_price: str
    supplier: str
    urgency: str
    status: str
    reason: Optional[str] = None
    financial_impact: Optional[str] = None
    confidence_score: str
    quotes: Optional[List[VendorQuote]] = []
    class Config:
        from_attributes = True

# Notification Schemas
class NotificationResponse(BaseModel):
    id: str
    organization_id: str
    title: str
    time: str
    read: bool
    type: str

# Copilot / AI Simulation Schemas
class CopilotQueryRequest(BaseModel):
    prompt: str
    organization_id: Optional[str] = None
    context: Optional[dict] = None

class CopilotQueryResponse(BaseModel):
    response: str
    confidence: float = 0.99
    suggested_actions: Optional[List[str]] = []

# Payment & Settlement Schemas
class PaymentCaptureRequest(BaseModel):
    payment_id: str
    amount: int = 6688000 # In subunits (paise or cents)
    currency: str = "INR"
    order_id: Optional[str] = "ORD-8942"
    po_number: Optional[str] = "PO-8942-RESTOCK"
    vendor: Optional[str] = "Apex Precision Machining Ltd."
    invoice_ref: Optional[str] = "#INV-2026-8942-AP"
    method: Optional[str] = "razorpay"
    organization_id: Optional[str] = None

class PaymentCaptureResponse(BaseModel):
    id: str
    organization_id: str
    status: str
    amount: float
    currency: str
    vendor: str
    invoice_ref: str
    erp_synced: bool
    timestamp: str

class PaymentTransactionResponse(BaseModel):
    id: str
    organization_id: str
    order_id: Optional[str] = None
    po_number: Optional[str] = None
    amount: float
    currency: str
    method: str
    vendor: str
    invoice_ref: str
    status: str
    erp_synced: bool
    created_at: datetime
    class Config:
        from_attributes = True

class PaymentConfigResponse(BaseModel):
    gateway: str
    key_id: str
    currency: str
    supported_methods: List[str]
    escrow_smart_contract: str
    status: str

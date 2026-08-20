from sqlalchemy import Column, Integer, String, Float, Boolean, Text, DateTime, ForeignKey
from datetime import datetime
from backend.database import Base

class OrganizationModel(Base):
    __tablename__ = "organizations"

    id = Column(String, primary_key=True, index=True) # e.g. org_tata_motors
    name = Column(String, nullable=False, index=True) # e.g. Tata Motors
    domain = Column(String, nullable=False, index=True) # e.g. tatamotors.com
    industry = Column(String, nullable=False) # e.g. Automotive & EV Manufacturing
    country = Column(String, nullable=False, default="India")
    logo_url = Column(String, nullable=True)
    is_active = Column(Boolean, default=True)
    created_at = Column(DateTime, default=datetime.utcnow)

class UserModel(Base):
    __tablename__ = "users"

    id = Column(Integer, primary_key=True, index=True)
    organization_id = Column(String, ForeignKey("organizations.id"), index=True, nullable=False, default="org_tata_motors")
    email = Column(String, index=True, nullable=False)
    password = Column(String, default="admin123") # Enterprise credential
    name = Column(String, nullable=False)
    role = Column(String, default="VP of Global Logistics")
    avatar = Column(String, default="https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80")
    created_at = Column(DateTime, default=datetime.utcnow)

class OrderModel(Base):
    __tablename__ = "orders"

    id = Column(String, primary_key=True, index=True) # e.g. ORD-8942
    organization_id = Column(String, ForeignKey("organizations.id"), index=True, nullable=False, default="org_tata_motors")
    item = Column(String, nullable=False)
    sku = Column(String, nullable=False)
    supplier = Column(String, nullable=False)
    origin = Column(String, nullable=False)
    destination = Column(String, nullable=False)
    carrier = Column(String, nullable=False)
    status = Column(String, default="In Transit") # In Transit, Customs Hold, Delivered
    status_color = Column(String, default="tertiary")
    eta = Column(String, nullable=False)
    progress = Column(Integer, default=0)
    value = Column(String, nullable=False)
    priority = Column(String, default="High")
    timeline_json = Column(Text, nullable=True) # JSON serialized timeline
    created_at = Column(DateTime, default=datetime.utcnow)

class InventoryModel(Base):
    __tablename__ = "inventory"

    id = Column(Integer, primary_key=True, autoincrement=True)
    organization_id = Column(String, ForeignKey("organizations.id"), index=True, nullable=False, default="org_tata_motors")
    sku = Column(String, index=True, nullable=False) # e.g. SKU-BAT-884
    name = Column(String, nullable=False)
    category = Column(String, nullable=False)
    warehouse = Column(String, nullable=False)
    on_hand = Column(Integer, default=0)
    min_safety = Column(Integer, default=0)
    incoming = Column(Integer, default=0)
    unit_cost = Column(String, default="$100.00")
    turnover = Column(String, default="10.0x/yr")
    status = Column(String, default="Optimal")
    status_color = Column(String, default="tertiary")
    updated_at = Column(DateTime, default=datetime.utcnow, onupdate=datetime.utcnow)

class SupplierModel(Base):
    __tablename__ = "suppliers"

    id = Column(String, primary_key=True, index=True) # e.g. SUP-01
    organization_id = Column(String, ForeignKey("organizations.id"), index=True, nullable=False, default="org_tata_motors")
    name = Column(String, nullable=False)
    location = Column(String, nullable=False)
    category = Column(String, nullable=False)
    vetted = Column(Boolean, default=True)
    otif = Column(String, default="99.0%")
    defect_rate = Column(String, default="0.010%")
    trust_score = Column(Integer, default=95)
    active_contracts = Column(Integer, default=1)
    lead_time_days = Column(Integer, default=14)
    avatar = Column(String, default="factory")

class RestockApprovalModel(Base):
    __tablename__ = "approvals"

    id = Column(String, primary_key=True, index=True) # e.g. APV-401
    organization_id = Column(String, ForeignKey("organizations.id"), index=True, nullable=False, default="org_tata_motors")
    po_number = Column(String, nullable=False)
    sku = Column(String, nullable=False)
    item = Column(String, nullable=False)
    qty = Column(Integer, default=500)
    total_cost = Column(String, nullable=False)
    unit_price = Column(String, nullable=False)
    supplier = Column(String, nullable=False)
    urgency = Column(String, default="High")
    status = Column(String, default="Pending Authorization") # Pending Authorization, Approved, Rejected
    reason = Column(Text, nullable=True)
    financial_impact = Column(String, nullable=True)
    confidence_score = Column(String, default="99.0%")
    quotes_json = Column(Text, nullable=True) # JSON serialized quotes
    created_at = Column(DateTime, default=datetime.utcnow)

class NotificationModel(Base):
    __tablename__ = "notifications"

    id = Column(String, primary_key=True, index=True)
    organization_id = Column(String, ForeignKey("organizations.id"), index=True, nullable=False, default="org_tata_motors")
    title = Column(String, nullable=False)
    time_label = Column(String, default="Just now")
    is_read = Column(Boolean, default=False)
    notif_type = Column(String, default="ai") # ai, transit, alert, supplier
    created_at = Column(DateTime, default=datetime.utcnow)

class PaymentTransactionModel(Base):
    __tablename__ = "payment_transactions"

    id = Column(String, primary_key=True, index=True) # e.g. pay_9842...
    organization_id = Column(String, ForeignKey("organizations.id"), index=True, nullable=False, default="org_tata_motors")
    order_id = Column(String, nullable=True, index=True) # e.g. ORD-8942
    po_number = Column(String, nullable=True, index=True) # e.g. PO-8942-RESTOCK
    amount = Column(Float, nullable=False) # e.g. 66880.00
    currency = Column(String, default="INR")
    method = Column(String, default="razorpay") # razorpay, ach, escrow
    vendor = Column(String, default="Apex Precision Machining Ltd.")
    invoice_ref = Column(String, default="#INV-2026-8942-AP")
    status = Column(String, default="CAPTURED") # CAPTURED, SETTLED, ESCROW_LOCKED
    erp_synced = Column(Boolean, default=True)
    created_at = Column(DateTime, default=datetime.utcnow)

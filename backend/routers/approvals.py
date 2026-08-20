import json
import random
from typing import List
from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from backend.database import get_db
from backend.models import RestockApprovalModel, OrderModel, InventoryModel, NotificationModel
from backend.schemas import RestockApprovalResponse, VendorQuote
from backend.auth_utils import get_tenant_org_id

router = APIRouter(prefix="/api/approvals", tags=["Restock Approvals"])

@router.get("", response_model=List[RestockApprovalResponse])
def get_approvals(
    tenant_org_id: str = Depends(get_tenant_org_id),
    db: Session = Depends(get_db)
):
    """
    Returns pending purchase order approvals scoped strictly to active tenant.
    """
    approvals = db.query(RestockApprovalModel).filter(
        RestockApprovalModel.organization_id == tenant_org_id,
        RestockApprovalModel.status == "Pending Authorization"
    ).all()
    
    result = []
    for a in approvals:
        quotes = []
        if a.quotes_json:
            try:
                quotes = json.loads(a.quotes_json)
            except Exception:
                quotes = []
        result.append(RestockApprovalResponse(
            id=a.id,
            organization_id=a.organization_id,
            po_number=a.po_number,
            sku=a.sku,
            item=a.item,
            qty=a.qty,
            total_cost=a.total_cost,
            unit_price=a.unit_price,
            supplier=a.supplier,
            urgency=a.urgency,
            status=a.status,
            reason=a.reason,
            financial_impact=a.financial_impact,
            confidence_score=a.confidence_score,
            quotes=[VendorQuote(**q) for q in quotes]
        ))
    return result

@router.post("/{approval_id}/approve")
def approve_restock_po(
    approval_id: str,
    tenant_org_id: str = Depends(get_tenant_org_id),
    db: Session = Depends(get_db)
):
    """
    Approves restock PO and converts it to active tenant order.
    """
    apv = db.query(RestockApprovalModel).filter(
        RestockApprovalModel.id == approval_id,
        RestockApprovalModel.organization_id == tenant_org_id
    ).first()
    if not apv:
        raise HTTPException(status_code=404, detail="Approval not found in this organization")

    apv.status = "Approved & Dispatched"

    # Create active Order for the same organization
    order_id = f"ORD-{random.randint(9000, 9999)}"
    timeline = [
        {"time": "Just now", "title": "Electronic PO Signed & Transmitted to ERP", "desc": f"Enterprise PO {apv.po_number} cleared authorization threshold.", "done": True},
        {"time": "In 4 hours", "title": "Supplier Automated Production Schedule", "desc": "Supplier ERP confirmed batch allocation.", "done": False},
        {"time": "In 5 Days", "title": "Air Freight Cargo Handover", "desc": "Pre-manifest filed with customs.", "done": False}
    ]
    new_order = OrderModel(
        id=order_id,
        organization_id=tenant_org_id,
        item=apv.item,
        sku=apv.sku,
        supplier=apv.supplier,
        origin="Shenzhen / Taipei Hub",
        destination="Regional Facility",
        carrier="Express Autonomous Freight",
        status="In Transit",
        status_color="tertiary",
        eta="In 5 Business Days",
        progress=15,
        value=apv.total_cost,
        priority=apv.urgency,
        timeline_json=json.dumps(timeline)
    )
    db.add(new_order)

    # Update Inventory Incoming stock for that tenant
    inv = db.query(InventoryModel).filter(
        InventoryModel.sku == apv.sku,
        InventoryModel.organization_id == tenant_org_id
    ).first()
    if inv:
        inv.incoming = (inv.incoming or 0) + apv.qty
        inv.status = "Incoming Replenishment"
        inv.status_color = "tertiary"

    # Log notification for tenant
    db.add(NotificationModel(
        id=f"NOTIF-{random.randint(1000, 9999)}",
        organization_id=tenant_org_id,
        title=f"PO {apv.po_number} Authorized & Dispatched to ERP",
        time_label="Just now",
        is_read=False,
        notif_type="transit"
    ))

    db.commit()
    return {"message": "PO Approved", "po_number": apv.po_number, "order_id": order_id}

@router.post("/{approval_id}/reject")
def reject_restock_po(
    approval_id: str,
    tenant_org_id: str = Depends(get_tenant_org_id),
    db: Session = Depends(get_db)
):
    """
    Rejects restock PO with tenant isolation check.
    """
    apv = db.query(RestockApprovalModel).filter(
        RestockApprovalModel.id == approval_id,
        RestockApprovalModel.organization_id == tenant_org_id
    ).first()
    if not apv:
        raise HTTPException(status_code=404, detail="Approval not found in this organization")
    apv.status = "Rejected"
    db.commit()
    return {"message": "PO Rejected & Archived", "po_number": apv.po_number}

import json
import random
from typing import List, Optional
from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from backend.database import get_db
from backend.models import OrderModel, NotificationModel
from backend.schemas import OrderCreate, OrderResponse, TimelineStep
from backend.auth_utils import get_tenant_org_id

router = APIRouter(prefix="/api/orders", tags=["Orders & Logistics"])

@router.get("", response_model=List[OrderResponse])
def get_all_orders(
    status: Optional[str] = None,
    tenant_org_id: str = Depends(get_tenant_org_id),
    db: Session = Depends(get_db)
):
    """
    Returns orders filtered strictly by the active tenant organization.
    """
    query = db.query(OrderModel).filter(OrderModel.organization_id == tenant_org_id)
    if status:
        query = query.filter(OrderModel.status.ilike(f"%{status}%"))
    orders = query.order_by(OrderModel.created_at.desc()).all()

    result = []
    for o in orders:
        timeline = []
        if o.timeline_json:
            try:
                timeline = json.loads(o.timeline_json)
            except Exception:
                timeline = []
        result.append(OrderResponse(
            id=o.id,
            organization_id=o.organization_id,
            item=o.item,
            sku=o.sku,
            supplier=o.supplier,
            origin=o.origin,
            destination=o.destination,
            carrier=o.carrier,
            status=o.status,
            status_color=o.status_color,
            eta=o.eta,
            progress=o.progress,
            value=o.value,
            priority=o.priority,
            timeline=[TimelineStep(**t) for t in timeline]
        ))
    return result

@router.get("/{order_id}", response_model=OrderResponse)
def get_order_by_id(
    order_id: str,
    tenant_org_id: str = Depends(get_tenant_org_id),
    db: Session = Depends(get_db)
):
    """
    Returns a single order with strict tenant isolation check.
    """
    o = db.query(OrderModel).filter(
        OrderModel.id == order_id,
        OrderModel.organization_id == tenant_org_id
    ).first()
    
    if not o:
        raise HTTPException(status_code=404, detail="Order not found in this organization")
    
    timeline = []
    if o.timeline_json:
        try:
            timeline = json.loads(o.timeline_json)
        except Exception:
            timeline = []
            
    return OrderResponse(
        id=o.id,
        organization_id=o.organization_id,
        item=o.item,
        sku=o.sku,
        supplier=o.supplier,
        origin=o.origin,
        destination=o.destination,
        carrier=o.carrier,
        status=o.status,
        status_color=o.status_color,
        eta=o.eta,
        progress=o.progress,
        value=o.value,
        priority=o.priority,
        timeline=[TimelineStep(**t) for t in timeline]
    )

@router.post("", response_model=OrderResponse)
def create_order(
    req: OrderCreate,
    tenant_org_id: str = Depends(get_tenant_org_id),
    db: Session = Depends(get_db)
):
    """
    Creates a new order assigned to the active tenant organization.
    """
    target_org_id = req.organization_id or tenant_org_id
    order_id = f"ORD-{random.randint(9000, 9999)}"
    timeline = [
        {"time": "Just now", "title": "Order Dispatched to Supplier", "desc": "Electronic procurement PO confirmed", "done": True},
        {"time": "Tomorrow 08:00", "title": "Origin Warehouse Packaging", "desc": "Awaiting container consolidation", "done": False},
        {"time": req.eta or "Oct 29", "title": "Destination Delivery", "desc": "Delivery to destination dock", "done": False}
    ]

    new_order = OrderModel(
        id=order_id,
        organization_id=target_org_id,
        item=req.item,
        sku=req.sku,
        supplier=req.supplier,
        origin=req.origin or "Shenzhen, CN",
        destination=req.destination or "Regional Hub",
        carrier=req.carrier or "DHL Global Express",
        status="In Transit",
        status_color="tertiary",
        eta=req.eta or "Oct 29, 2026",
        progress=10,
        value=req.value or "$120,000",
        priority=req.priority or "High",
        timeline_json=json.dumps(timeline)
    )
    db.add(new_order)

    # Add notification scoped to tenant
    db.add(NotificationModel(
        id=f"NOTIF-{random.randint(1000, 9999)}",
        organization_id=target_org_id,
        title=f"Order {order_id} created for {req.supplier}",
        time_label="Just now",
        is_read=False,
        notif_type="transit"
    ))

    db.commit()
    db.refresh(new_order)

    return OrderResponse(
        id=new_order.id,
        organization_id=new_order.organization_id,
        item=new_order.item,
        sku=new_order.sku,
        supplier=new_order.supplier,
        origin=new_order.origin,
        destination=new_order.destination,
        carrier=new_order.carrier,
        status=new_order.status,
        status_color=new_order.status_color,
        eta=new_order.eta,
        progress=new_order.progress,
        value=new_order.value,
        priority=new_order.priority,
        timeline=[TimelineStep(**t) for t in timeline]
    )

@router.post("/{order_id}/expedite", response_model=OrderResponse)
def expedite_order(
    order_id: str,
    tenant_org_id: str = Depends(get_tenant_org_id),
    db: Session = Depends(get_db)
):
    """
    Expedites freight routing with tenant check.
    """
    o = db.query(OrderModel).filter(
        OrderModel.id == order_id,
        OrderModel.organization_id == tenant_org_id
    ).first()
    if not o:
        raise HTTPException(status_code=404, detail="Order not found in this organization")

    o.carrier = f"{o.carrier} (Priority Air Express)"
    o.priority = "Expedited"
    o.status = "In Transit (Expedited)"
    o.status_color = "primary"

    db.commit()
    db.refresh(o)

    timeline = []
    if o.timeline_json:
        try:
            timeline = json.loads(o.timeline_json)
        except Exception:
            timeline = []

    return OrderResponse(
        id=o.id,
        organization_id=o.organization_id,
        item=o.item,
        sku=o.sku,
        supplier=o.supplier,
        origin=o.origin,
        destination=o.destination,
        carrier=o.carrier,
        status=o.status,
        status_color=o.status_color,
        eta=o.eta,
        progress=o.progress,
        value=o.value,
        priority=o.priority,
        timeline=[TimelineStep(**t) for t in timeline]
    )

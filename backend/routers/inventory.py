from typing import List, Optional
from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from backend.database import get_db
from backend.models import InventoryModel
from backend.schemas import InventoryItemResponse
from backend.auth_utils import get_tenant_org_id

router = APIRouter(prefix="/api/inventory", tags=["Inventory Intelligence"])

@router.get("", response_model=List[InventoryItemResponse])
def get_inventory(
    category: Optional[str] = None,
    status: Optional[str] = None,
    tenant_org_id: str = Depends(get_tenant_org_id),
    db: Session = Depends(get_db)
):
    """
    Returns inventory items filtered strictly by the active tenant organization.
    """
    query = db.query(InventoryModel).filter(InventoryModel.organization_id == tenant_org_id)
    if category:
        query = query.filter(InventoryModel.category.ilike(f"%{category}%"))
    if status:
        query = query.filter(InventoryModel.status.ilike(f"%{status}%"))
    return query.all()

@router.get("/{sku}", response_model=InventoryItemResponse)
def get_inventory_item(
    sku: str,
    tenant_org_id: str = Depends(get_tenant_org_id),
    db: Session = Depends(get_db)
):
    """
    Returns a single SKU item scoped to the active tenant organization.
    """
    item = db.query(InventoryModel).filter(
        InventoryModel.sku == sku,
        InventoryModel.organization_id == tenant_org_id
    ).first()
    if not item:
        raise HTTPException(status_code=404, detail="SKU not found in this organization")
    return item

from typing import List, Optional
from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from backend.database import get_db
from backend.models import SupplierModel
from backend.schemas import SupplierResponse
from backend.auth_utils import get_tenant_org_id

router = APIRouter(prefix="/api/suppliers", tags=["Supplier Management"])

@router.get("", response_model=List[SupplierResponse])
def get_suppliers(
    category: Optional[str] = None,
    tenant_org_id: str = Depends(get_tenant_org_id),
    db: Session = Depends(get_db)
):
    """
    Returns verified suppliers scoped strictly to the active tenant organization.
    """
    query = db.query(SupplierModel).filter(SupplierModel.organization_id == tenant_org_id)
    if category:
        query = query.filter(SupplierModel.category.ilike(f"%{category}%"))
    return query.all()

@router.get("/{supplier_id}", response_model=SupplierResponse)
def get_supplier_by_id(
    supplier_id: str,
    tenant_org_id: str = Depends(get_tenant_org_id),
    db: Session = Depends(get_db)
):
    """
    Returns supplier by ID with tenant isolation check.
    """
    sup = db.query(SupplierModel).filter(
        SupplierModel.id == supplier_id,
        SupplierModel.organization_id == tenant_org_id
    ).first()
    if not sup:
        raise HTTPException(status_code=404, detail="Supplier not found in this organization")
    return sup

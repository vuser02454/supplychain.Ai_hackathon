from typing import List, Optional
from fastapi import APIRouter, Depends, HTTPException, Query
from sqlalchemy.orm import Session
from backend.database import get_db
from backend.organization_service import organization_service
from backend.schemas import OrganizationResponse, OrganizationSearchItem, OrganizationSearchResponse

router = APIRouter(prefix="/api/organizations", tags=["Multi-Tenant Organizations"])

@router.get("/search", response_model=OrganizationSearchResponse)
def search_organizations(
    q: Optional[str] = Query(None, description="Search query by company name, domain, industry, or country"),
    limit: int = Query(20, ge=1, le=50),
    db: Session = Depends(get_db)
):
    """
    Search registered enterprise organizations dynamically.
    Used during multi-tenant login flow to select the target enterprise tenant.
    """
    results = organization_service.search_organizations(db, query=q, limit=limit)
    return OrganizationSearchResponse(
        query=q or "",
        total=len(results),
        organizations=results
    )

@router.get("", response_model=List[OrganizationResponse])
def list_all_organizations(db: Session = Depends(get_db)):
    """Lists all active tenant organizations."""
    from backend.models import OrganizationModel
    return db.query(OrganizationModel).filter(OrganizationModel.is_active == True).order_by(OrganizationModel.name.asc()).all()

@router.get("/{org_id}", response_model=OrganizationResponse)
def get_organization(org_id: str, db: Session = Depends(get_db)):
    """Retrieves an organization profile by ID."""
    org = organization_service.get_organization_by_id(db, org_id)
    if not org:
        raise HTTPException(status_code=404, detail="Organization not found in SupplyChain.AI registry")
    return org

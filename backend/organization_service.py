from typing import List, Optional
from sqlalchemy.orm import Session
from sqlalchemy import or_
from backend.models import OrganizationModel
from backend.schemas import OrganizationSearchItem

class OrganizationService:
    """
    Enterprise Organization Service.
    Acts as the single source of truth for registered SupplyChain.AI tenant organizations.
    Modular design allows seamless plug-in of external company intelligence directories (e.g. Clearbit, OpenCorporates)
    for lookup/enrichment without compromising tenant access boundaries.
    """

    def search_organizations(self, db: Session, query: Optional[str] = None, limit: int = 15) -> List[OrganizationSearchItem]:
        """
        Searches the local SupplyChain.AI registered tenant organizations.
        Matches against name, domain, industry, and country.
        """
        db_query = db.query(OrganizationModel).filter(OrganizationModel.is_active == True)
        
        if query and query.strip():
            clean_q = f"%{query.strip().lower()}%"
            db_query = db_query.filter(
                or_(
                    OrganizationModel.name.ilike(clean_q),
                    OrganizationModel.domain.ilike(clean_q),
                    OrganizationModel.industry.ilike(clean_q),
                    OrganizationModel.country.ilike(clean_q),
                    OrganizationModel.id.ilike(clean_q)
                )
            )
        
        orgs = db_query.order_by(OrganizationModel.name.asc()).limit(limit).all()
        
        results = [
            OrganizationSearchItem(
                id=o.id,
                name=o.name,
                domain=o.domain,
                industry=o.industry,
                country=o.country,
                logo_url=o.logo_url,
                is_active=o.is_active
            )
            for o in orgs
        ]

        # Optional Hook: External company directory discovery preview (non-authoritative)
        # If no registered tenant matches query, we can query external registry in future.
        # However, tenant access is strictly enforced via the local registered database.

        return results

    def get_organization_by_id(self, db: Session, org_id: str) -> Optional[OrganizationModel]:
        """Returns organization record by ID."""
        return db.query(OrganizationModel).filter(OrganizationModel.id == org_id).first()

    def get_organization_by_domain(self, db: Session, domain: str) -> Optional[OrganizationModel]:
        """Returns organization record by corporate domain."""
        return db.query(OrganizationModel).filter(OrganizationModel.domain == domain.lower().strip()).first()

organization_service = OrganizationService()

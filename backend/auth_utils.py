import json
from typing import Optional, Tuple
from fastapi import Header, Query, Request, HTTPException, Depends
from sqlalchemy.orm import Session
from backend.database import get_db
from backend.models import UserModel, OrganizationModel

def get_authenticated_user_and_tenant(
    request: Request,
    authorization: Optional[str] = Header(None, alias="Authorization"),
    x_organization_id: Optional[str] = Header(None, alias="X-Organization-Id"),
    org_id: Optional[str] = Query(None, alias="org_id"),
    db: Session = Depends(get_db)
) -> Tuple[Optional[UserModel], str]:
    """
    Resolves the authenticated user and tenant organization context.
    The session token is the authoritative source of truth for the tenant context.
    Prevents cross-tenant spoofing: if a request includes an X-Organization-Id header
    that differs from the authenticated user's organization, access is denied (HTTP 403).
    """
    authenticated_user = None
    token_org_id = None

    if authorization and authorization.startswith("Bearer "):
        token = authorization.replace("Bearer ", "").strip()
        if token.startswith("tenant_session_"):
            parts = token.split("_")
            if len(parts) >= 3:
                try:
                    user_id = int(parts[2])
                    user = db.query(UserModel).filter(UserModel.id == user_id).first()
                    if user:
                        authenticated_user = user
                        token_org_id = user.organization_id
                except (ValueError, IndexError):
                    pass

    # If user is authenticated, their user.organization_id is the authoritative tenant context
    if authenticated_user and token_org_id:
        # Cross-tenant security check: Client must not attempt to query another tenant
        requested_org = x_organization_id or org_id
        if requested_org and requested_org.strip() != token_org_id:
            raise HTTPException(
                status_code=403,
                detail=f"Access Denied: Authenticated session belongs to '{token_org_id}'. Cannot access '{requested_org}'."
            )
        return authenticated_user, token_org_id

    # Fallback for unauthenticated/demo endpoints or public discovery
    candidate_org = x_organization_id or org_id or "org_tata_motors"
    org = db.query(OrganizationModel).filter(OrganizationModel.id == candidate_org).first()
    if not org:
        first_org = db.query(OrganizationModel).filter(OrganizationModel.is_active == True).first()
        candidate_org = first_org.id if first_org else "org_tata_motors"

    return None, candidate_org

def get_tenant_org_id(
    context: Tuple[Optional[UserModel], str] = Depends(get_authenticated_user_and_tenant)
) -> str:
    """Dependency helper returning strictly the validated tenant organization ID."""
    _, org_id = context
    return org_id

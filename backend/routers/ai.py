from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from backend.database import get_db
from backend.models import OrganizationModel, InventoryModel, OrderModel
from backend.ai_service import ai_service
from backend.schemas import CopilotQueryRequest, CopilotQueryResponse
from backend.auth_utils import get_tenant_org_id

router = APIRouter(prefix="/api/ai", tags=["AI Copilot & Simulation"])

@router.post("/copilot", response_model=CopilotQueryResponse)
def query_ai_copilot(
    req: CopilotQueryRequest,
    tenant_org_id: str = Depends(get_tenant_org_id),
    db: Session = Depends(get_db)
):
    target_org_id = req.organization_id or tenant_org_id
    org = db.query(OrganizationModel).filter(OrganizationModel.id == target_org_id).first()
    org_name = org.name if org else "Enterprise"

    # Context enrichment for this tenant
    context = req.context or {}
    context["organization_id"] = target_org_id
    context["organization_name"] = org_name

    # Add quick tenant stats to context
    inv_count = db.query(InventoryModel).filter(InventoryModel.organization_id == target_org_id).count()
    order_count = db.query(OrderModel).filter(OrderModel.organization_id == target_org_id).count()
    context["active_orders_count"] = order_count
    context["inventory_skus_count"] = inv_count

    result = ai_service.query_copilot(req.prompt, context)
    return CopilotQueryResponse(
        response=result["response"],
        confidence=result.get("confidence", 0.99),
        suggested_actions=result.get("suggested_actions", [])
    )

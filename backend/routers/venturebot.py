from fastapi import APIRouter
from schemas import VentureBotRequest, VentureBotResponse
from ai_service import ai_service

router = APIRouter(prefix="/api/venturebot", tags=["VentureBot"])

@router.post("/chat", response_model=VentureBotResponse)
def chat_with_venturebot(req: VentureBotRequest):
    profile_dict = req.founder_context.model_dump()
    result = ai_service.chat_venturebot(
        message=req.message,
        profile_context=profile_dict,
        chat_history=req.chat_history
    )
    return VentureBotResponse(**result)

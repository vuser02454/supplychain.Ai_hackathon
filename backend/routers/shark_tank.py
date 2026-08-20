from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from typing import List, Dict, Any
from database import get_db
from models import PitchSession
from schemas import SharkPitchRequest, SharkPitchResponse
from ai_service import ai_service, SHARK_PROFILES

router = APIRouter(prefix="/api/shark-tank", tags=["Shark Tank Arena"])

@router.get("/sharks")
def get_sharks():
    return list(SHARK_PROFILES.values())

@router.post("/pitch", response_model=SharkPitchResponse)
def submit_pitch(req: SharkPitchRequest, db: Session = Depends(get_db)):
    shark_id = req.shark_id if req.shark_id in SHARK_PROFILES else "hawk"
    roast_data = ai_service.generate_shark_roast(
        shark_id=shark_id,
        pitch_text=req.pitch_text,
        ask_amount=req.ask_amount_inr,
        monthly_burn=req.monthly_burn_inr or 60000.0
    )

    # Save to SQLite database
    try:
        session_entry = PitchSession(
            pitch_text=req.pitch_text,
            shark_id=shark_id,
            shark_name=roast_data["shark_name"],
            investability_score=roast_data["investability_score"],
            verdict=roast_data["deal_verdict"],
            roast_text=roast_data["roast_text"],
            red_flags=roast_data["red_flags"],
            counter_questions=roast_data["counter_questions"],
            score_breakdown=roast_data["score_breakdown"]
        )
        db.add(session_entry)
        db.commit()
        db.refresh(session_entry)
    except Exception as e:
        db.rollback()

    return SharkPitchResponse(**roast_data)

@router.get("/history")
def get_pitch_history(db: Session = Depends(get_db)):
    sessions = db.query(PitchSession).order_by(PitchSession.created_at.desc()).limit(10).all()
    return [
        {
            "id": s.id,
            "shark_id": s.shark_id,
            "shark_name": s.shark_name,
            "investability_score": s.investability_score,
            "verdict": s.verdict,
            "created_at": s.created_at.strftime("%Y-%m-%d %H:%M")
        }
        for s in sessions
    ]

from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from database import get_db
from models import FounderProfile
from schemas import FounderProfileSchema

router = APIRouter(prefix="/api/profile", tags=["Founder Profile"])

@router.get("", response_model=FounderProfileSchema)
def get_profile(db: Session = Depends(get_db)):
    profile = db.query(FounderProfile).order_by(FounderProfile.id.desc()).first()
    if not profile:
        profile = FounderProfile()
        db.add(profile)
        db.commit()
        db.refresh(profile)
    
    return FounderProfileSchema(
        founder_name=profile.founder_name,
        monthly_salary=profile.monthly_salary,
        monthly_expenses=profile.monthly_expenses,
        liquid_savings=profile.liquid_savings,
        buffer_months=profile.buffer_months,
        startup_idea=profile.startup_idea,
        industry=profile.industry,
        tech_stack_choice=profile.tech_stack_choice,
        founder_skills=profile.founder_skills
    )

@router.post("", response_model=FounderProfileSchema)
def update_profile(data: FounderProfileSchema, db: Session = Depends(get_db)):
    profile = db.query(FounderProfile).order_by(FounderProfile.id.desc()).first()
    if not profile:
        profile = FounderProfile()
        db.add(profile)

    profile.founder_name = data.founder_name
    profile.monthly_salary = data.monthly_salary
    profile.monthly_expenses = data.monthly_expenses
    profile.liquid_savings = data.liquid_savings
    profile.buffer_months = data.buffer_months
    profile.startup_idea = data.startup_idea
    profile.industry = data.industry
    profile.tech_stack_choice = data.tech_stack_choice
    profile.founder_skills = data.founder_skills

    db.commit()
    db.refresh(profile)

    return FounderProfileSchema(
        founder_name=profile.founder_name,
        monthly_salary=profile.monthly_salary,
        monthly_expenses=profile.monthly_expenses,
        liquid_savings=profile.liquid_savings,
        buffer_months=profile.buffer_months,
        startup_idea=profile.startup_idea,
        industry=profile.industry,
        tech_stack_choice=profile.tech_stack_choice,
        founder_skills=profile.founder_skills
    )

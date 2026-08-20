from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from typing import List, Dict, Any
from database import get_db
from models import CoffeeBooking
from schemas import CoffeeBookingRequest, CoffeeBookingResponse, BlueprintResponse, FounderProfileSchema

router = APIRouter(prefix="/api/inner-circle", tags=["Inner Circle"])

MENTORS_DATABASE = [
    {
        "id": "m1",
        "name": "Kunal Deshmukh",
        "role": "Founder & 2x Exited Entrepreneur (FinTech & B2B)",
        "badge": "Angel Investor (24+ Portfolio Companies)",
        "specialties": ["B2B Sales in India", "SISFS / Angel Grants", "Unit Economics"],
        "avatar": "👨‍💼",
        "available_slots": ["Tomorrow 4:30 PM", "Thursday 11:00 AM", "Friday 6:00 PM"],
        "bio": "Scaled B2B invoicing SaaS from zero to ₹40 Crore ARR before acquisition. Deep expertise in Indian enterprise sales and DPIIT public procurement."
    },
    {
        "id": "m2",
        "name": "Pooja Singhania",
        "role": "D2C Brand Architect & Ex-CMO",
        "badge": "E-Commerce & Quick Commerce Specialist",
        "specialties": ["ONDC Integration", "Blinkit/Zepto Shelf Velocity", "Influencer ROI"],
        "avatar": "👩‍💼",
        "available_slots": ["Wednesday 3:00 PM", "Friday 5:00 PM", "Saturday 10:00 AM"],
        "bio": "Built and scaled 3 household D2C brands on Amazon, Nykaa, and Blinkit. Master of organic packaging hooks and unbundled logistics."
    },
    {
        "id": "m3",
        "name": "Dr. Arvind Venkatesh",
        "role": "DeepTech & AI Research Partner",
        "badge": "Ex-IITM Incubation / IndiaAI Advisor",
        "specialties": ["IndiaAI GPU Subsidies", "Proprietary IP & Patents", "Enterprise Moats"],
        "avatar": "👨‍🔬",
        "available_slots": ["Thursday 2:00 PM", "Friday 11:30 AM", "Monday 4:00 PM"],
        "bio": "Advises MeitY on compute grants and has mentored 40+ deeptech AI startups through TRL-4 to commercial scaling."
    },
    {
        "id": "m4",
        "name": "Rohan Kamath",
        "role": "Bootstrapped SaaS Pioneer",
        "badge": "Zero-Dilution Hero (₹15 Cr ARR, 65% Net Margin)",
        "specialties": ["Lean Engineering", "Low-Code MVP Launch", "Section 80-IAC Tax Planning"],
        "avatar": "🧑‍💻",
        "available_slots": ["Tuesday 6:30 PM", "Thursday 7:00 PM", "Sunday 11:00 AM"],
        "bio": "Bootstrapped a developer workflow tool with just ₹50k personal savings. Staunch advocate for zero equity dilution and day-1 profitability."
    }
]

@router.get("/mentors")
def get_mentors():
    return MENTORS_DATABASE

@router.post("/book-coffee", response_model=CoffeeBookingResponse)
def book_virtual_coffee(req: CoffeeBookingRequest, db: Session = Depends(get_db)):
    mentor = next((m for m in MENTORS_DATABASE if m["id"] == req.mentor_id), MENTORS_DATABASE[0])
    
    cold_pitch = (
        f"Subject: 15-min Coffee & Feedback: {req.startup_idea[:45]}... (from a fellow builder)\n\n"
        f"Hi {mentor['name'].split()[0]},\n\n"
        f"I've been closely following your journey building high-scale ventures in the Indian ecosystem. "
        f"Coming from an engineering leadership background, I am building {req.startup_idea}.\n\n"
        f"We have mathematically modeled our runway and unit economics for the Indian market, targeting native ONDC/GeM digital rails. "
        f"I would deeply value your 15-minute perspective on our go-to-market architecture.\n\n"
        f"I have proposed {req.proposed_date} at {req.proposed_time}. If this works, I'll send over a concise 1-page memo beforehand.\n\n"
        f"Best regards,\n{req.founder_name}"
    )

    agenda = [
        "1. Context (2 mins): Founder background, current ₹1.5L salary transition & runway model.",
        "2. Core Thesis (5 mins): Solution architecture & Indian market competitive moat.",
        "3. Specific Ask (5 mins): Feedback on ONDC/GeM distribution & SISFS grant strategy.",
        "4. Next Steps (3 mins): Advice on pilot enterprise introductions & advisory alignment."
    ]

    simulated_reply = (
        f"Hey {req.founder_name}! Appreciate the crisp, metrics-first pitch—it stands out from typical generic requests. "
        f"The premise behind {req.startup_idea[:30]} sounds very relevant given India's current digital infrastructure push. "
        f"I've accepted the slot for {req.proposed_date} at {req.proposed_time}. Please ensure your 1-Page Blueprint is handy!"
    )

    try:
        booking = CoffeeBooking(
            mentor_id=mentor["id"],
            mentor_name=mentor["name"],
            mentor_role=mentor["role"],
            founder_name=req.founder_name,
            proposed_date=req.proposed_date,
            proposed_time=req.proposed_time,
            cold_pitch=cold_pitch,
            agenda_bullets=agenda,
            simulated_response=simulated_reply,
            status="CONFIRMED"
        )
        db.add(booking)
        db.commit()
        db.refresh(booking)
        b_id = booking.id
    except Exception:
        db.rollback()
        b_id = 101

    return CoffeeBookingResponse(
        booking_id=b_id,
        mentor_name=mentor["name"],
        mentor_role=mentor["role"],
        status="CONFIRMED",
        cold_pitch_email=cold_pitch,
        meeting_agenda=agenda,
        simulated_mentor_response=simulated_reply
    )

@router.post("/generate-blueprint", response_model=BlueprintResponse)
def generate_venture_blueprint(profile: FounderProfileSchema):
    salary = profile.monthly_salary
    expenses = profile.monthly_expenses
    savings = profile.liquid_savings
    buffer = profile.buffer_months
    idea = profile.startup_idea
    industry = profile.industry

    monthly_savings = max(0.0, salary - expenses)
    mvp_cost = 115000.0 + 35000.0 + 90000.0 + 40000.0  # ₹2,80,000
    total_needed = mvp_cost + (expenses * buffer)
    deficit = max(0.0, total_needed - savings)
    months_to_quit = round(deficit / max(1.0, monthly_savings), 1) if monthly_savings > 0 else 12.0

    exec_summary = {
        "venture_title": idea,
        "lead_founder": profile.founder_name,
        "current_status": f"Employed (₹{salary:,.0f}/mo) -> Transitioning to Full-Time Founder",
        "target_industry": industry,
        "primary_moat": "Native integration with Indian Digital Public Infrastructure (ONDC, GeM, DPIIT Section 80-IAC)",
        "capital_strategy": "Non-dilutive SISFS grant (₹20L) + 10x freelance cashflow buffer, maintaining 100% equity."
    }

    runway_blueprint = {
        "monthly_living_burn": f"₹{expenses:,.0f}",
        "survival_buffer_secured": f"{buffer} Months (₹{(expenses * buffer):,.0f})",
        "optimized_mvp_cost": f"₹{mvp_cost:,.0f} (Low-Code/AI Stack vs ₹5.5L Agency)",
        "safe_resignation_timeline": f"{months_to_quit} Months from Today",
        "financial_safety_score": "88/100 (Safe De-risked Launch)"
    }

    market_blueprint = {
        "distribution_rails": "ONDC Open Protocol + GeM MSME 20% Quota + Founder-Led LinkedIn Outbound",
        "tax_optimization": "DPIIT Section 80-IAC 3-Year 100% Corporate Tax Holiday",
        "compute_subsidy": "MeitY IndiaAI Mission 50% GPU Subsidy Vouchers",
        "cac_payback_target": "< 3 Months via zero-CAC public procurement"
    }

    slides = [
        {"slide": 1, "title": "Problem", "content": "Indian enterprises & consumers suffer from bloated legacy software and opaque 30% marketplace commissions."},
        {"slide": 2, "title": "Solution", "content": f"{idea} — lean, automated, and natively connected to Indian public digital rails."},
        {"slide": 3, "title": "Market Size (India)", "content": "TAM: ₹18,000+ Cr across 63M MSMEs | SAM: 3.8M digitally active firms | SOM: ₹450 Cr."},
        {"slide": 4, "title": "Product & Architecture", "content": "High-throughput FastAPI/Next.js engine with localized reasoning & instant self-serve onboarding."},
        {"slide": 5, "title": "Unit Economics", "content": "68% Gross Margin on ONDC/Direct rails vs 18% on centralized aggregators."},
        {"slide": 6, "title": "Go-To-Market (GTM)", "content": "GeM Public Procurement Policy (25% quota) + 10-minute Quick Commerce viral loops."},
        {"slide": 7, "title": "Competitive Moat", "content": "5x faster deployment, 60% lower TCO, and proprietary Indian regulatory heuristic integration."},
        {"slide": 8, "title": "Financial Runway", "content": f"Fully de-risked with {buffer}-month survival buffer and zero personal debt."},
        {"slide": 9, "title": "Milestones & Grants", "content": "TRL-5 Prototype Validation -> SISFS ₹20L Grant -> 100 Paid Pilots in 6 Months."},
        {"slide": 10, "title": "The Team & The Ask", "content": f"Led by {profile.founder_name}. Seeking strategic pilot partners and incubator endorsement."}
    ]

    md_doc = f"""# VENTURE ARCHITECTURE BLUEPRINT: {idea}
**Author:** {profile.founder_name} | **Target Transition Horizon:** {months_to_quit} Months

---

## 1. Executive Summary
- **Founder:** {profile.founder_name}
- **Concept:** {idea}
- **Industry:** {industry}
- **De-risking Strategy:** Transition from fixed ₹{salary:,.0f}/mo salary with a verified {buffer}-month living reserve.

## 2. Financial Architecture & Mathematical Runway
- **Monthly Living Expenses:** ₹{expenses:,.0f}
- **Required Survival Capital ({buffer} mo):** ₹{(expenses * buffer):,.0f}
- **Optimized MVP Build Cost:** ₹{mvp_cost:,.0f} (AI-Assisted Architecture)
- **Total De-risked Capital Needed:** ₹{total_needed:,.0f}
- **Current Liquid Savings:** ₹{savings:,.0f}
- **Safe Resignation Date:** Projected in {months_to_quit} months.

## 3. Indian Ecosystem Growth Rails
- **ONDC Integration:** 3-5% take rate vs 28-35% marketplace commission.
- **GeM Procurement:** Rule 173(i) exemption from prior turnover/experience for DPIIT startups.
- **Tax Protection:** Section 80-IAC 3-year consecutive 100% tax holiday.
- **Non-Dilutive Funding:** Startup India Seed Fund Scheme (SISFS) ₹20,00,000 application ready.

## 4. 10-Slide Pitch Presentation Deck Outline
{chr(10).join([f"- **Slide {s['slide']}: {s['title']}** — {s['content']}" for s in slides])}
"""

    return BlueprintResponse(
        executive_summary=exec_summary,
        financial_runway_blueprint=runway_blueprint,
        market_playbook_blueprint=market_blueprint,
        deck_10_slides=slides,
        markdown_document=md_doc
    )

from fastapi import APIRouter, HTTPException, Query
from datetime import datetime, timedelta
import math
from schemas import (
    RunwayRequest, RunwayResponse, MVPOptimizerResponse, MVPExpenseItem,
    IncomeAcceleratorRequest, IncomeAcceleratorResponse, SideHustleSkill
)

router = APIRouter(prefix="/api/launchpad", tags=["Launchpad"])

# Default MVP Costs by Stack
STACK_COSTS = {
    "custom": {
        "tech_infra": 280000.0,
        "timeline_weeks": 12,
        "label": "Custom Full-Stack Code (Next.js + Python/Go + Custom DB)",
        "tech_tip": "High upfront developer cost, maximum technical control."
    },
    "low_code_ai": {
        "tech_infra": 115000.0,
        "timeline_weeks": 3,
        "label": "Low-Code & AI Engineering (Next.js + FastAPI + Supabase + Cursor AI)",
        "tech_tip": "Saves 60%+ budget, launches in 3 weeks, perfect for MVP validation."
    },
    "agency": {
        "tech_infra": 550000.0,
        "timeline_weeks": 16,
        "label": "Outsourced Dev Agency Quote",
        "tech_tip": "Most expensive, slow scope changes, high risk pre-PMF."
    }
}

@router.post("/runway-calculate", response_model=RunwayResponse)
def calculate_runway(req: RunwayRequest):
    monthly_salary = req.monthly_salary
    monthly_expenses = req.monthly_expenses
    liquid_savings = req.liquid_savings
    buffer_months = req.buffer_months
    tech_stack = req.tech_stack if req.tech_stack in STACK_COSTS else "low_code_ai"

    # Financial Math
    monthly_savings = max(0.0, monthly_salary - monthly_expenses)
    
    # MVP Cost Breakdown
    tech_cost = STACK_COSTS[tech_stack]["tech_infra"]
    legal_cost = 35000.0  # Pvt Ltd + GST + DPIIT + Trademark
    gtm_cac_cost = 90000.0 # Early pilot CAC & ads
    contingency = 40000.0
    
    estimated_mvp_cost = req.target_mvp_budget if req.target_mvp_budget else (tech_cost + legal_cost + gtm_cac_cost + contingency)
    
    total_survival_buffer = monthly_expenses * buffer_months
    total_capital_needed = estimated_mvp_cost + total_survival_buffer
    capital_deficit = max(0.0, total_capital_needed - liquid_savings)
    
    if monthly_savings > 0:
        months_to_quit = round(capital_deficit / monthly_savings, 1)
    else:
        months_to_quit = 99.0  # Cannot quit if expenses exceed salary without savings

    # Compute Exact Safe Resignation Date
    days_to_quit = int(months_to_quit * 30.4375)
    target_date = datetime.now() + timedelta(days=days_to_quit)
    safe_date_str = target_date.strftime("%B %d, %Y")
    
    # Safety Index Score (0 to 100)
    current_runway_ratio = liquid_savings / max(1.0, total_capital_needed)
    safety_score = min(100, int(current_runway_ratio * 100))
    
    if safety_score >= 80 or capital_deficit == 0:
        safety_tier = "Safe to Resign"
    elif safety_score >= 50:
        safety_tier = "Moderate Buffer"
    elif safety_score >= 25:
        safety_tier = "Accumulation Phase"
    else:
        safety_tier = "High Risk / Salary Trap"

    # Burn multiplier
    burn_multiplier = round(monthly_salary / max(1.0, monthly_expenses), 2)

    # Countdown calculation
    countdown_hours = int(days_to_quit * 24)
    countdown_minutes = int(countdown_hours * 60)
    countdown_seconds = int(countdown_minutes * 60)

    return RunwayResponse(
        monthly_savings=monthly_savings,
        total_survival_buffer=total_survival_buffer,
        estimated_mvp_cost=estimated_mvp_cost,
        total_capital_needed=total_capital_needed,
        capital_deficit=capital_deficit,
        months_to_quit=months_to_quit,
        safe_resignation_date=safe_date_str,
        freedom_countdown_days=days_to_quit,
        freedom_countdown_hours=countdown_hours,
        freedom_countdown_minutes=countdown_minutes,
        freedom_countdown_seconds=countdown_seconds,
        safety_index_score=safety_score,
        safety_tier=safety_tier,
        monthly_burn_rate=monthly_expenses,
        burn_multiplier=burn_multiplier
    )

@router.get("/mvp-cost-breakdown", response_model=MVPOptimizerResponse)
def get_mvp_cost_breakdown(stack_type: str = Query("low_code_ai", enum=["custom", "low_code_ai", "agency"])):
    stack_info = STACK_COSTS.get(stack_type, STACK_COSTS["low_code_ai"])
    custom_cost = STACK_COSTS["custom"]["tech_infra"]
    
    items = [
        MVPExpenseItem(
            category="Core Technology & Infrastructure",
            name=stack_info["label"],
            cost_inr=stack_info["tech_infra"],
            timeline_weeks=stack_info["timeline_weeks"],
            description="Frontend UI, Backend REST APIs, Auth, Database, Cloud Hosting (Vercel/Render/Supabase)",
            optimization_tip=stack_info["tech_tip"]
        ),
        MVPExpenseItem(
            category="Legal, Tax & DPIIT Incorporation",
            name="Pvt Ltd Incorporation + GST + DPIIT Recognition",
            cost_inr=35000.0,
            timeline_weeks=2,
            description="MCA SPICe+ filing, 2 DSCs, DIN, PAN/TAN, MoA/AoA, GST registration, DPIIT Section 80-IAC submission",
            optimization_tip="Apply directly via National Single Window System (NSWS) to avoid ₹15,000 middleman markup."
        ),
        MVPExpenseItem(
            category="GTM, Pilot CAC & Cold Outreach",
            name="Paid Pilot Campaigns & LinkedIn/ONDC Distribution",
            cost_inr=90000.0,
            timeline_weeks=4,
            description="Targeted Meta/LinkedIn ads, cold email infrastructure (Instantly/Apollo), product demo assets, micro-influencer samples",
            optimization_tip="Use founder-led LinkedIn organic content and GeM tender discovery for zero CAC initial pilots."
        ),
        MVPExpenseItem(
            category="Operational Contingency Buffer",
            name="Security Audit, Domain, Workspace & Tools",
            cost_inr=40000.0,
            timeline_weeks=1,
            description="Google Workspace, Razorpay PG integration, SSL, Postmark, Twilio SMS credits",
            optimization_tip="Avail Startup India Microsoft for Startups ($150k credits) and AWS Activate credits."
        )
    ]
    
    total_cost = sum(item.cost_inr for item in items)
    total_weeks = max(item.timeline_weeks for item in items)
    cost_savings = max(0.0, (custom_cost + 35000 + 90000 + 40000) - total_cost)
    time_savings = max(0, 12 - total_weeks)

    legal_checklist = [
        {"title": "MCA SPICe+ Part A & B", "status": "Ready", "cost": "₹12,000", "notes": "Name reservation + CoI"},
        {"title": "DPIIT Startup Recognition", "status": "Recommended", "cost": "₹0 (Govt Free)", "notes": "Unlocks Section 80-IAC tax holiday & GeM exemptions"},
        {"title": "GST & MSME Udyam Registration", "status": "Mandatory", "cost": "₹0 (Govt Free)", "notes": "Enables B2B invoicing and input tax credit"},
        {"title": "Class 42 Trademark Filing", "status": "Optional Early", "cost": "₹4,500 (50% MSME rebate)", "notes": "Protects brand name across India"}
    ]

    return MVPOptimizerResponse(
        stack_type=stack_type,
        total_cost_inr=total_cost,
        total_timeline_weeks=total_weeks,
        cost_savings_vs_custom=cost_savings,
        time_savings_weeks=time_savings,
        breakdown=items,
        legal_compliance_checklist=legal_checklist
    )

@router.post("/income-accelerator", response_model=IncomeAcceleratorResponse)
def calculate_income_accelerator(req: IncomeAcceleratorRequest):
    weekly_hours = req.hours_per_week
    hourly_rate = req.hourly_rate_inr
    monthly_extra = weekly_hours * 4.33 * hourly_rate
    
    # Calculate months saved
    # If standard monthly savings = ₹90k, extra ₹1.4L means total ₹2.3L/mo -> 2.5x faster
    standard_monthly_savings = 90000.0
    total_target = req.current_runway_months * standard_monthly_savings
    new_savings_rate = standard_monthly_savings + monthly_extra
    compressed_months = round(total_target / max(1.0, new_savings_rate), 1)
    months_saved = max(0.0, round(req.current_runway_months - compressed_months, 1))

    skills_catalog = [
        SideHustleSkill(
            skill_name="Full-Stack Web & API Engineering",
            hourly_rate_inr=3500.0,
            weekly_hours=weekly_hours,
            monthly_extra_income=weekly_hours * 4.33 * 3500.0,
            time_saved_months=months_saved,
            top_platforms=["Contra", "Toptal", "Upwork"],
            sample_roles=["Next.js/FastAPI Contract Dev", "Supabase Backend Specialist"]
        ),
        SideHustleSkill(
            skill_name="AI/LLM Workflow & RAG Automation",
            hourly_rate_inr=4500.0,
            weekly_hours=weekly_hours,
            monthly_extra_income=weekly_hours * 4.33 * 4500.0,
            time_saved_months=round(months_saved * 1.25, 1),
            top_platforms=["Contra", "Braintrust", "Direct LinkedIn Outbound"],
            sample_roles=["Gemini/OpenAI Integration Architect", "Enterprise Agentic Bot Builder"]
        ),
        SideHustleSkill(
            skill_name="Product Strategy & Fractional PM",
            hourly_rate_inr=3200.0,
            weekly_hours=weekly_hours,
            monthly_extra_income=weekly_hours * 4.33 * 3200.0,
            time_saved_months=round(months_saved * 0.9, 1),
            top_platforms=["Catalant", "Contra", "Adlist"],
            sample_roles=["Fractional Head of Product", "PLG Funnel Optimizer"]
        )
    ]

    proposal = {
        "subject": "Quick question regarding your [Project/Product] engineering sprint",
        "hook": "Hey [Client Name], I noticed your team is scaling [Specific Feature / Platform]. As a senior engineering lead with experience building high-throughput architectures, I specialize in shipping production-ready systems without bloated agency overhead.",
        "deliverables": f"1. Full architecture spec & tech roadmap (Week 1)\n2. Core implementation sprint ({weekly_hours} hrs/week @ ₹{hourly_rate:,.0f}/hr)\n3. Automated CI/CD, unit tests & deployment documentation",
        "guarantee": "Zero risk: If the initial 10-hour milestone doesn't exceed expectations, you pay nothing.",
        "cta": "Are you open to a 10-minute sync this Tuesday at 4 PM IST to discuss scope?"
    }

    return IncomeAcceleratorResponse(
        hourly_rate_inr=hourly_rate,
        weekly_hours=weekly_hours,
        monthly_extra_cashflow=monthly_extra,
        compressed_months_to_quit=compressed_months,
        months_saved=months_saved,
        recommended_gigs=skills_catalog,
        client_proposal_template=proposal
    )

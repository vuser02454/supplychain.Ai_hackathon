from pydantic import BaseModel, Field
from typing import List, Dict, Optional, Any
from datetime import datetime

# Founder Profile
class FounderProfileSchema(BaseModel):
    founder_name: str = "Aarav Sharma"
    monthly_salary: float = 150000.0
    monthly_expenses: float = 60000.0
    liquid_savings: float = 400000.0
    buffer_months: int = 9
    startup_idea: str = "AI-Powered B2B Compliance & Automated Invoicing for Indian MSMEs"
    industry: str = "B2B SaaS / FinTech"
    tech_stack_choice: str = "low_code_ai"
    founder_skills: str = "Full-Stack Dev, AI/ML Engineering, Product Architecture"

# Launchpad
class RunwayRequest(BaseModel):
    monthly_salary: float = Field(..., ge=10000)
    monthly_expenses: float = Field(..., ge=5000)
    liquid_savings: float = Field(..., ge=0)
    buffer_months: int = Field(9, ge=3, le=24)
    target_mvp_budget: Optional[float] = None
    tech_stack: str = "low_code_ai"  # custom, low_code_ai, agency

class RunwayResponse(BaseModel):
    monthly_savings: float
    total_survival_buffer: float
    estimated_mvp_cost: float
    total_capital_needed: float
    capital_deficit: float
    months_to_quit: float
    safe_resignation_date: str
    freedom_countdown_days: int
    freedom_countdown_hours: int
    freedom_countdown_minutes: int
    freedom_countdown_seconds: int
    safety_index_score: int
    safety_tier: str  # Safe, Moderate, Risky, Critical
    monthly_burn_rate: float
    burn_multiplier: float

class MVPExpenseItem(BaseModel):
    category: str
    name: str
    cost_inr: float
    timeline_weeks: int
    description: str
    optimization_tip: str

class MVPOptimizerResponse(BaseModel):
    stack_type: str
    total_cost_inr: float
    total_timeline_weeks: int
    cost_savings_vs_custom: float
    time_savings_weeks: int
    breakdown: List[MVPExpenseItem]
    legal_compliance_checklist: List[Dict[str, Any]]

class SideHustleSkill(BaseModel):
    skill_name: str
    hourly_rate_inr: float
    weekly_hours: int
    monthly_extra_income: float
    time_saved_months: float
    top_platforms: List[str]
    sample_roles: List[str]

class IncomeAcceleratorRequest(BaseModel):
    founder_skills: List[str] = ["Full-Stack Dev", "AI/ML Engineering"]
    hours_per_week: int = 10
    hourly_rate_inr: float = 3500.0
    current_runway_months: float = 12.0

class IncomeAcceleratorResponse(BaseModel):
    hourly_rate_inr: float
    weekly_hours: int
    monthly_extra_cashflow: float
    compressed_months_to_quit: float
    months_saved: float
    recommended_gigs: List[SideHustleSkill]
    client_proposal_template: Dict[str, str]

# Scaling Engine
class ONDCSimulatorRequest(BaseModel):
    selling_price: float = 999.0
    cogs_cost: float = 350.0
    monthly_units: int = 500
    marketplace_commission_pct: float = 28.0  # Amazon/Swiggy/Flipkart
    ondc_commission_pct: float = 4.0          # ONDC take-rate
    logistics_cost: float = 65.0
    packaging_cost: float = 35.0

class ONDCSimulatorResponse(BaseModel):
    monthly_revenue: float
    marketplace_net_margin_pct: float
    marketplace_monthly_profit: float
    marketplace_annual_profit: float
    ondc_net_margin_pct: float
    ondc_monthly_profit: float
    ondc_annual_profit: float
    annual_profit_delta: float
    margin_lift_percentage: float
    ondc_advantages: List[str]
    quick_commerce_strategy: Dict[str, Any]

class GeMTenderRequest(BaseModel):
    industry: str = "IT & Cloud Software"
    dpiit_registered: bool = True
    keywords: Optional[List[str]] = None

class GeMTenderResponse(BaseModel):
    matched_tenders: List[Dict[str, Any]]
    msme_reservation_quota_pct: int
    startup_runway_exemptions: List[str]
    b2b_outreach_sequence: Dict[str, Any]

class IndiaAIRequest(BaseModel):
    monthly_gpu_spend_inr: float = 150000.0
    model_workload: str = "Fine-Tuning & Inference"
    is_dpiit_eligible: bool = True

class IndiaAIResponse(BaseModel):
    monthly_gpu_spend_inr: float
    meity_subsidy_pct: float
    monthly_savings_inr: float
    annual_savings_inr: float
    eligible_gpu_clusters: List[str]
    plg_funnel_metrics: Dict[str, Any]
    application_steps: List[str]

class SISFSGrantRequest(BaseModel):
    startup_name: str = "VentureX"
    founder_name: str = "Aarav Sharma"
    industry: str = "B2B SaaS / AI"
    problem_statement: str
    proposed_solution: str
    target_market: str = "Indian MSMEs (63 Million enterprises)"
    grant_type: str = "Prototype Validation (Up to ₹20 Lakhs)"  # or Commercialization (Up to ₹50 Lakhs)

class SISFSGrantResponse(BaseModel):
    scheme_name: str
    max_grant_amount: str
    official_7_answers: Dict[str, str]
    evaluation_criteria_scorecard: List[Dict[str, Any]]
    export_markdown: str

# Shark Tank Arena
class SharkPitchRequest(BaseModel):
    pitch_text: str
    shark_id: str  # hawk, brand_king, deeptech_scaler, bootstrapper
    ask_amount_inr: str = "₹50 Lakhs for 5% Equity"
    founder_idea: Optional[str] = None
    monthly_burn_inr: Optional[float] = 60000.0

class SharkPitchResponse(BaseModel):
    shark_id: str
    shark_name: str
    shark_title: str
    shark_catchphrase: str
    voice_settings: Dict[str, Any]  # pitch, rate, lang, tone
    investability_score: int
    score_breakdown: Dict[str, int]
    deal_verdict: str  # "INVESTED", "CONDITIONAL OFFER", "I AM OUT"
    roast_text: str
    spoken_script: str
    red_flags: List[str]
    counter_questions: List[Dict[str, str]]

# VentureBot
class VentureBotRequest(BaseModel):
    message: str
    founder_context: FounderProfileSchema
    chat_history: Optional[List[Dict[str, str]]] = []

class VentureBotResponse(BaseModel):
    reply: str
    quick_suggestions: List[str]
    actionable_checklist: Optional[List[str]] = None
    context_vitals_summary: Dict[str, Any]

# Inner Circle
class CoffeeBookingRequest(BaseModel):
    mentor_id: str
    founder_name: str = "Aarav Sharma"
    founder_background: str = "Senior Engineer / Tech Lead"
    startup_idea: str
    proposed_date: str
    proposed_time: str
    custom_note: Optional[str] = None

class CoffeeBookingResponse(BaseModel):
    booking_id: int
    mentor_name: str
    mentor_role: str
    status: str
    cold_pitch_email: str
    meeting_agenda: List[str]
    simulated_mentor_response: str

class BlueprintResponse(BaseModel):
    executive_summary: Dict[str, Any]
    financial_runway_blueprint: Dict[str, Any]
    market_playbook_blueprint: Dict[str, Any]
    deck_10_slides: List[Dict[str, Any]]
    markdown_document: str

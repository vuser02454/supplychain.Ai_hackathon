from fastapi import APIRouter
from typing import Dict, Any, List
from schemas import (
    ONDCSimulatorRequest, ONDCSimulatorResponse,
    GeMTenderRequest, GeMTenderResponse,
    IndiaAIRequest, IndiaAIResponse,
    SISFSGrantRequest, SISFSGrantResponse
)

router = APIRouter(prefix="/api/scaling", tags=["Scaling Engine"])

@router.post("/ondc-simulate", response_model=ONDCSimulatorResponse)
def simulate_ondc_margins(req: ONDCSimulatorRequest):
    price = req.selling_price
    cogs = req.cogs_cost
    units = req.monthly_units
    mkt_comm_pct = req.marketplace_commission_pct
    ondc_comm_pct = req.ondc_commission_pct
    logistics = req.logistics_cost
    packaging = req.packaging_cost

    monthly_rev = price * units

    # Traditional Marketplace Economics (Amazon / Swiggy / Flipkart)
    # Price - COGS - (Price * comm) - Logistics - Packaging - (Ad/Listing tax ~8%)
    mkt_comm_amt = price * (mkt_comm_pct / 100.0)
    mkt_ad_tax = price * 0.07  # Sponsored listings fee mandatory on Amazon
    mkt_unit_profit = price - cogs - mkt_comm_amt - logistics - packaging - mkt_ad_tax
    mkt_monthly_profit = max(0.0, mkt_unit_profit * units)
    mkt_annual_profit = mkt_monthly_profit * 12.0
    mkt_margin_pct = round((mkt_unit_profit / price) * 100.0, 1)

    # ONDC Open Network Economics
    # Price - COGS - (Price * ondc_comm) - Logistics - Packaging
    ondc_comm_amt = price * (ondc_comm_pct / 100.0)
    ondc_unit_profit = price - cogs - ondc_comm_amt - logistics - packaging
    ondc_monthly_profit = max(0.0, ondc_unit_profit * units)
    ondc_annual_profit = ondc_monthly_profit * 12.0
    ondc_margin_pct = round((ondc_unit_profit / price) * 100.0, 1)

    annual_delta = ondc_annual_profit - mkt_annual_profit
    margin_lift = round(ondc_margin_pct - mkt_margin_pct, 1)

    advantages = [
        f"Save ₹{(mkt_comm_amt - ondc_comm_amt):,.0f} per unit in commission fees alone (3-5% vs 25-35%)",
        "Direct ownership of Indian buyer data, customer phone numbers, and repeat purchase remarketing",
        "Zero arbitrary account suspensions or algorithmic shadow-banning by centralized gatekeepers",
        "Unbundled third-party logistics via Shadowfax, Delhivery, Dunzo, and Shiprocket protocols"
    ]

    quick_commerce = {
        "channel": "Quick Commerce (Blinkit, Zepto, Swiggy Instamart)",
        "optimal_asp": "₹299 - ₹899",
        "margin_buffer_needed": "40% - 50% gross margin to absorb 12-18% dark store listing fee",
        "shelf_velocity_tactic": "Localized pin-code micro-campaigns to drive instant 10-minute cart conversions"
    }

    return ONDCSimulatorResponse(
        monthly_revenue=monthly_rev,
        marketplace_net_margin_pct=mkt_margin_pct,
        marketplace_monthly_profit=mkt_monthly_profit,
        marketplace_annual_profit=mkt_annual_profit,
        ondc_net_margin_pct=ondc_margin_pct,
        ondc_monthly_profit=ondc_monthly_profit,
        ondc_annual_profit=ondc_annual_profit,
        annual_profit_delta=annual_delta,
        margin_lift_percentage=margin_lift,
        ondc_advantages=advantages,
        quick_commerce_strategy=quick_commerce
    )

@router.post("/gem-tender-match", response_model=GeMTenderResponse)
def match_gem_tenders(req: GeMTenderRequest):
    tenders = [
        {
            "tender_id": "GEM/2026/B/891204",
            "title": "Automated Cloud-Based Data Management & AI Analytics Suite",
            "department": "Ministry of Electronics and Information Technology (MeitY)",
            "estimated_value": "₹45,00,000",
            "deadline": "14 Days Remaining",
            "msme_exemption": "Prior Turnover & Experience Waived for DPIIT Startups",
            "relevance_score": "96%"
        },
        {
            "tender_id": "GEM/2026/B/774102",
            "title": "Digital Invoicing & Compliance Verification Software for PSUs",
            "department": "National Informatics Centre (NIC)",
            "estimated_value": "₹28,50,000",
            "deadline": "21 Days Remaining",
            "msme_exemption": "100% EMD (Earnest Money Deposit) Exemption",
            "relevance_score": "92%"
        },
        {
            "tender_id": "GEM/2026/B/663910",
            "title": "Custom Workflow Automation & Citizen Service Portal",
            "department": "Government of Karnataka / e-Governance Dept",
            "estimated_value": "₹35,00,000",
            "deadline": "9 Days Remaining",
            "msme_exemption": "Direct Procurement up to ₹5 Lakhs under Rule 149",
            "relevance_score": "88%"
        }
    ]

    exemptions = [
        "Rule 173(i) of GFR 2017: Total exemption from Prior Turnover and Prior Experience criteria for DPIIT recognized startups.",
        "Rule 170(i) of GFR: 100% exemption from submitting Earnest Money Deposit (EMD / Bid Security).",
        "Public Procurement Policy: Mandatory 25% annual procurement by Govt Depts & PSUs from MSEs, with 4% earmarked for SC/ST and 3% for Women entrepreneurs.",
        "GeM Startup Runway: Dedicated showcase portal allowing DPIIT startups to list innovative products directly for govt buyers."
    ]

    b2b_outreach = {
        "sequence_type": "DPIIT-Recognized B2B / PSU Direct Outreach",
        "step_1_subject": "DPIIT Recognized Solution for [Department/Company] Compliance Workflow",
        "step_1_body": "Respected [Designation/Officer],\n\nWe are a DPIIT-recognized startup under the Startup India Mission (#DIPP104829). We have developed a high-throughput, automated platform that reduces manual verification time by 70%.\n\nUnder the Public Procurement Policy for MSEs, our solution qualifies for direct GeM onboarding with complete EMD exemption.\n\nMay we present a 10-minute digital demonstration for your technical committee this Thursday at 11:30 AM?\n\nWarm regards,\n[Founder Name]\nFounder & CEO",
        "step_2_followup": "Following up with our 1-page GeM Product Compliance Whitepaper and security audit certificate."
    }

    return GeMTenderResponse(
        matched_tenders=tenders,
        msme_reservation_quota_pct=25,
        startup_runway_exemptions=exemptions,
        b2b_outreach_sequence=b2b_outreach
    )

@router.post("/india-ai-subsidy", response_model=IndiaAIResponse)
def calculate_india_ai_subsidy(req: IndiaAIRequest):
    spend = req.monthly_gpu_spend_inr
    subsidy_pct = 50.0  # Up to 50% compute subsidy under IndiaAI Mission
    monthly_saved = spend * (subsidy_pct / 100.0)
    annual_saved = monthly_saved * 12.0

    clusters = [
        "C-DAC AIRAWAT Compute Cluster (10,000+ GPUs)",
        "NxtGen & Yotta Sovereign AI Cloud Vouchers",
        "NIC AI Grid & Bhashini Localized Voice/Language Models",
        "IIT Madras / IIT Bombay AI Supercomputing Pods"
    ]

    plg = {
        "funnel_type": "India Enterprise Product-Led Growth",
        "freemium_tier": "Free for up to 50 automated transactions/month (Zero marginal cost with IndiaAI subsidy)",
        "pro_tier": "₹1,999/month (Targeting 5,000 SME customers = ₹1 Crore ARR)",
        "cac_payback_months": 2.4,
        "target_ltv_cac_ratio": "5.8x"
    }

    steps = [
        "Register startup on the IndiaAI Mission Portal (indiaai.gov.in) with DPIIT Certificate",
        "Select required compute tier (NVIDIA H100 / A100 / L40S hours)",
        "Submit 2-page AI architecture brief showing indigenous dataset utilization",
        "Receive subsidized compute credits and direct API endpoints within 10 business days"
    ]

    return IndiaAIResponse(
        monthly_gpu_spend_inr=spend,
        meity_subsidy_pct=subsidy_pct,
        monthly_savings_inr=monthly_saved,
        annual_savings_inr=annual_saved,
        eligible_gpu_clusters=clusters,
        plg_funnel_metrics=plg,
        application_steps=steps
    )

@router.post("/sisfs-grant-draft", response_model=SISFSGrantResponse)
def draft_sisfs_grant(req: SISFSGrantRequest):
    s_name = req.startup_name or "VentureX"
    f_name = req.founder_name or "Aarav Sharma"
    industry = req.industry
    prob = req.problem_statement or "Indian MSMEs face severe operational bottlenecks in manual compliance, accounting errors, and delayed payments, leading to working capital lockups."
    sol = req.proposed_solution or f"{s_name} is an AI-driven, ONDC-connected platform providing real-time compliance verification, automated invoicing, and instant grant eligibility mapping."
    market = req.target_market

    answers = {
        "q1_novelty": f"1. What is the innovative aspect and novelty of your product/service?\n\n{s_name} introduces an algorithmic workflow engine built natively on Indian Digital Public Infrastructure (ONDC, GeM, and DPIIT APIs). Unlike legacy monolithic ERPs that require months of implementation, {s_name} provides instant 5-minute self-serve onboarding, localized multi-lingual AI assistance, and automated compliance auditing that eliminates manual operational overhead by over 75%.",
        "q2_market_need": f"2. What is the market size and Indian socio-economic problem being addressed?\n\nThere are over 63 Million MSMEs in India contributing ~30% of GDP and 45% of manufacturing output. However, 85% struggle with regulatory compliance and delayed cashflows. {s_name} addresses a Total Addressable Market (TAM) of ₹18,000+ Crores in Indian enterprise enablement, directly advancing the Viksit Bharat digital economy mission.",
        "q3_tech_solution": f"3. Technical architecture and proprietary USP:\n\n{sol} Built on high-concurrency async Python/FastAPI and modern React architecture with end-to-end 256-bit encryption. The core IP lies in our proprietary Indian regulatory heuristic engine and automated tender matching algorithms.",
        "q4_trl_stage": "4. Current stage of development (Technology Readiness Level):\n\nTRL 4 / TRL 5 (Validated in Laboratory / Functional Prototype Ready). The core calculation engine, user onboarding, and API integrations have been developed. Seed grant funding will advance the prototype to TRL 7 (Demonstration in Operational Environment across 100 pilot Indian enterprises).",
        "q5_business_model": "5. Business model and revenue streams:\n\n1. Tiered SaaS Subscription (₹1,999/mo for SMEs, ₹9,999/mo for mid-market).\n2. Transactional processing fee (0.5% on automated digital settlements).\n3. Enterprise GeM tender bidding assistance packages.",
        "q6_grant_utilization": "6. Detailed milestone-based fund utilization (₹20,00,000):\n\n- Product Development & Cloud/GPU Infrastructure: ₹8,00,000 (40%)\n- Pilot Customer Testing, User Acquisition & Feedback: ₹5,00,000 (25%)\n- Legal, DPIIT Certification, Security Audits & Trademark: ₹3,00,000 (15%)\n- Operational Runway & Team Stipends: ₹4,00,000 (20%)\nTotal: ₹20,00,000 across 12-month milestone horizon.",
        "q7_team_competence": f"7. Team capability and execution track record:\n\nLed by {f_name} (Senior Technology & Product Lead with extensive full-stack system architecture experience). Supported by domain advisors in Indian taxation, corporate law, and high-scale distribution."
    }

    scorecard = [
        {"criteria": "Novelty and Feasibility of Idea", "weight": "25%", "score": "23/25"},
        {"criteria": "Impact on Indian Socio-Economic Landscape", "weight": "20%", "score": "19/20"},
        {"criteria": "Potential for Commercialization & Scalability", "weight": "20%", "score": "18/20"},
        {"criteria": "Team Capability and Execution Track Record", "weight": "15%", "score": "14/15"},
        {"criteria": "Clarity of Fund Utilization Plan", "weight": "20%", "score": "19/20"}
    ]

    export_md = f"""# OFFICIAL STARTUP INDIA SEED FUND SCHEME (SISFS) APPLICATION
**Applicant Startup:** {s_name}  
**Lead Founder:** {f_name}  
**Target Grant:** ₹20,00,000 (Prototype Validation Stage)  
**Industry:** {industry}  

---

{answers['q1_novelty']}

---

{answers['q2_market_need']}

---

{answers['q3_tech_solution']}

---

{answers['q4_trl_stage']}

---

{answers['q5_business_model']}

---

{answers['q6_grant_utilization']}

---

{answers['q7_team_competence']}
"""

    return SISFSGrantResponse(
        scheme_name="Startup India Seed Fund Scheme (SISFS)",
        max_grant_amount="₹20,00,000 (Grant) / ₹50,00,000 (Debt/Convertible)",
        official_7_answers=answers,
        evaluation_criteria_scorecard=scorecard,
        export_markdown=export_md
    )

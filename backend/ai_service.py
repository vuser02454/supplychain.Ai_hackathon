import os
import json
import logging
from typing import Dict, Any, List, Optional

logger = logging.getLogger("venture.ai")

GEMINI_API_KEY = os.environ.get("GEMINI_API_KEY", "")

# 4 Shark Personalities Definition
SHARK_PROFILES = {
    "hawk": {
        "id": "hawk",
        "name": "The Unit-Economics Hawk",
        "real_inspiration": "Aggressive Fintech Titan",
        "tagline": "Dhandha dikhao! Show me positive unit economics, 65%+ gross margins, and zero cash-burn fairy tales.",
        "voice_settings": {"pitch": 0.85, "rate": 1.15, "tone": "Aggressive, commanding, fast-paced", "lang": "hi-IN"},
        "focus_areas": ["Gross Margins (60%+)", "CAC Payback (< 6 months)", "Path to ₹100 Crore EBITDA", "Direct Sales"],
        "catchphrase": "Yeh sab doglapan hai agar cashflow negative hai!"
    },
    "brand_king": {
        "id": "brand_king",
        "name": "The D2C Brand King",
        "real_inspiration": "Lifestyle & Audio Brand Mogul",
        "tagline": "Branding kahan hai? Packaging kya hai? Blinkit aur Zepto pe repeat order kaise aayega?",
        "voice_settings": {"pitch": 1.1, "rate": 1.05, "tone": "High-energy, charismatic, consumer-obsessed", "lang": "en-IN"},
        "focus_areas": ["Unboxing & Brand Recall", "Quick-Commerce 10-min Shelf Velocity", "Organic Influencer Loops", "D2C Margins"],
        "catchphrase": "Hum bhi bana lenge agar brand mein dum nahi hai!"
    },
    "deeptech_scaler": {
        "id": "deeptech_scaler",
        "name": "The DeepTech Scaler",
        "real_inspiration": "Visionary Omnichannel & Tech Pioneer",
        "tagline": "Where is the proprietary algorithmic moat? Can this scale to ₹1,000 Crores across 100 Indian cities?",
        "voice_settings": {"pitch": 0.95, "rate": 0.95, "tone": "Thoughtful, strategic, vision-driven", "lang": "en-IN"},
        "focus_areas": ["Defensible IP / Algorithms", "Omnichannel Network Effects", "IndiaAI Compute Efficiency", "1000 Cr Scale"],
        "catchphrase": "Scale bina solid technology foundation ke nahi banta."
    },
    "bootstrapper": {
        "id": "bootstrapper",
        "name": "The Frugal Bootstrapper",
        "real_inspiration": "Zero-Dilution Tech Titan",
        "tagline": "Why give away 20% equity to VCs? Build with organic customer cashflow, zero debt, and stay 100% owner.",
        "voice_settings": {"pitch": 1.0, "rate": 0.98, "tone": "Calm, pragmatic, wisdom-laden", "lang": "en-IN"},
        "focus_areas": ["Zero Dilution", "Day-1 Customer Revenue", "Low Burn Architecture", "Sustainable Compounding"],
        "catchphrase": "Profitable dhandha is the ultimate freedom."
    }
}

class AIService:
    def __init__(self):
        self.api_key = os.environ.get("GEMINI_API_KEY", "")
        self.client = None
        if self.api_key:
            try:
                from google import genai
                self.client = genai.Client(api_key=self.api_key)
                logger.info("Google Gemini Client initialized successfully.")
            except Exception as e:
                logger.warning(f"Could not initialize Gemini Client: {e}. Falling back to heuristic engines.")

    def generate_shark_roast(self, shark_id: str, pitch_text: str, ask_amount: str, monthly_burn: float = 60000.0) -> Dict[str, Any]:
        shark = SHARK_PROFILES.get(shark_id, SHARK_PROFILES["hawk"])
        
        # Try Gemini LLM if key is present
        if self.client:
            try:
                prompt = f"""
                You are roleplaying as an Indian Shark Tank Investor: '{shark['name']}'.
                Personality traits: {shark['tagline']}.
                Catchphrase: {shark['catchphrase']}.
                
                The founder is pitching:
                Pitch: "{pitch_text}"
                Ask: "{ask_amount}"
                Current Burn: ₹{monthly_burn}/mo
                
                Return a strict JSON object with:
                - investability_score (integer between 35 and 92)
                - score_breakdown: object with integer keys "unit_economics", "market_size", "tech_moat", "founder_runway" (each out of 25)
                - deal_verdict: string exactly one of "INVESTED", "CONDITIONAL OFFER", "I AM OUT"
                - roast_text: string 2-3 paragraphs of sharp, authentic, Hinglish/English feedback in your exact personality.
                - spoken_script: string a punchy 2-3 sentence verbal summary suitable for speech synthesis.
                - red_flags: list of 3 concise red flags.
                - counter_questions: list of 3 objects with "question" and "why_shark_asks".
                """
                response = self.client.models.generate_content(
                    model="gemini-3.7-flash",
                    contents=prompt
                )
                text = response.text.strip()
                if "```json" in text:
                    text = text.split("```json")[1].split("```")[0].strip()
                elif "```" in text:
                    text = text.split("```")[1].split("```")[0].strip()
                parsed = json.loads(text)
                parsed["shark_id"] = shark["id"]
                parsed["shark_name"] = shark["name"]
                parsed["shark_title"] = shark["real_inspiration"]
                parsed["shark_catchphrase"] = shark["catchphrase"]
                parsed["voice_settings"] = shark["voice_settings"]
                return parsed
            except Exception as e:
                logger.warning(f"Gemini call failed: {e}. Using deterministic heuristic.")

        # High-Fidelity Heuristic Generation
        return self._heuristic_shark_roast(shark, pitch_text, ask_amount, monthly_burn)

    def _heuristic_shark_roast(self, shark: Dict[str, Any], pitch_text: str, ask_amount: str, monthly_burn: float) -> Dict[str, Any]:
        lower_pitch = pitch_text.lower()
        has_ai = "ai" in lower_pitch or "tech" in lower_pitch or "saas" in lower_pitch
        has_d2c = "brand" in lower_pitch or "product" in lower_pitch or "d2c" in lower_pitch or "food" in lower_pitch or "fashion" in lower_pitch
        has_margin = "margin" in lower_pitch or "revenue" in lower_pitch or "profit" in lower_pitch or "lakh" in lower_pitch
        
        # Calculate dynamic score
        base_score = 65
        if has_ai and shark["id"] == "deeptech_scaler":
            base_score += 18
        if has_d2c and shark["id"] == "brand_king":
            base_score += 16
        if has_margin and shark["id"] in ["hawk", "bootstrapper"]:
            base_score += 15
        
        score = min(92, max(42, base_score))
        
        if score >= 80:
            verdict = "INVESTED"
        elif score >= 65:
            verdict = "CONDITIONAL OFFER"
        else:
            verdict = "I AM OUT"

        if shark["id"] == "hawk":
            roast = (
                f"Dekho yaar, seedhi baat no bakwaas. You are asking for {ask_amount}, but have you looked at your unit economics? "
                f"If your monthly burn is ₹{monthly_burn:,.0f}, you need to show me a clear contribution margin of 60%+ before spending capital on paid marketing. "
                f"Customer Acquisition Cost (CAC) in India is unforgiving. If you are not profitable on first transaction, you are just subsidizing customers with investor money. "
                f"Fix the pricing power first, build direct B2B distribution, and then come to me. {shark['catchphrase']}"
            )
            spoken = f"Bhai, dhandha numbers pe chalta hai, hawa pe nahi! Fix your CAC to LTV ratio and show me 65% gross margins first. {shark['catchphrase']}"
            red_flags = [
                "CAC payback period exceeds 7 months in competitive Indian landscape",
                "Gross margins not yet proven above 60% baseline",
                "Reliance on discounts rather than organic product pull"
            ]
            questions = [
                {"question": "What is your blended CAC across organic vs paid channels in Tier 1 and Tier 2 cities?", "why_shark_asks": "To verify if you understand customer acquisition reality in India."},
                {"question": "How will your gross margin expand from 35% to 65% as you scale volume?", "why_shark_asks": "To ensure there is genuine operating leverage."},
                {"question": "If you don't raise another round for 18 months, how will you reach EBITDA breakeven?", "why_shark_asks": "To test if you have a zero-death survival roadmap."}
            ]
        elif shark["id"] == "brand_king":
            roast = (
                f"Bro, product theek hai, but where is the emotional hook? Where is the swag? In today's Indian market, attention is everything. "
                f"If a customer sees your brand on Blinkit or Zepto, will they click on it in 3 seconds? Your packaging and viral loop need to be 10x sharper. "
                f"D2C is won on repeat purchase rates and micro-influencer community culture. Make the brand irresistible! {shark['catchphrase']}"
            )
            spoken = f"Bro, product accha hai par brand narrative mein aag nahi hai! Quick-commerce shelf space pe standout karna padega. {shark['catchphrase']}"
            red_flags = [
                "Unclear visual identity and packaging differentiation against incumbents",
                "Quick-commerce (Blinkit/Zepto) 10-minute dark store margin buffer unmodeled",
                "Customer repeat purchase rate below 30% after 60 days"
            ]
            questions = [
                {"question": "What is your day-30 and day-90 cohort retention rate without sending promo discount notifications?", "why_shark_asks": "To see if customers genuinely love the product or just love discounts."},
                {"question": "How does your packaging protect unit margin after paying 12-18% dark store listing fees?", "why_shark_asks": "Quick-commerce unit economics require high ASP or fat margins."},
                {"question": "Who is the hero influencer persona who will champion your brand for free?", "why_shark_asks": "To evaluate organic community velocity."}
            ]
        elif shark["id"] == "deeptech_scaler":
            roast = (
                f"Your vision is ambitious, but let us examine the proprietary algorithmic moat. In the era of open-source foundational models, "
                f"a thin wrapper will get commoditized within 6 months. To build a ₹1,000 Crore enterprise, you need proprietary data flywheels, "
                f"native IndiaAI compute optimization, and deep workflow integration that creates massive switching costs for Indian enterprises."
            )
            spoken = f"Vision is massive, but where is the defensible IP? Without proprietary workflow integration, open-source models will commoditize this. Build a true moat!"
            red_flags = [
                "Potential API wrapper vulnerability if foundational LLMs release native features",
                "High GPU inference spend without MeitY / IndiaAI compute subsidy alignment",
                "Enterprise sales cycles in India taking 4 to 9 months without pilot fast-tracks"
            ]
            questions = [
                {"question": "What proprietary dataset or localized Indian workflow gives your model an unfair accuracy advantage?", "why_shark_asks": "To check if the technology moat is defensible against Big Tech."},
                {"question": "How are you optimizing token throughput and GPU compute costs for Indian sub-₹500 ARPU customers?", "why_shark_asks": "To verify technical scalability at Indian price points."},
                {"question": "Can you deploy an on-premise or sovereign cloud version for BFSI / Government clients on GeM?", "why_shark_asks": "To unlock high-ticket enterprise contracts."}
            ]
        else: # bootstrapper
            roast = (
                f"Why do you need ₹50 Lakhs from investors right now? Equity is the most expensive money you will ever take. "
                f"With modern AI engineering, low-code automations, and ONDC/GeM digital rails, you can launch this MVP for under ₹1.2 Lakhs. "
                f"Get your first 10 paying customers tomorrow, reinvest 100% of profits, maintain 100% equity ownership, and build a fortress business. {shark['catchphrase']}"
            )
            spoken = f"Why give away your company's equity so early? Launch with lean low-code tools, get 10 paying clients, and fund growth from real customer revenue. {shark['catchphrase']}"
            red_flags = [
                "Premature equity dilution before achieving product-market fit",
                "Over-engineering custom software before proving willingness-to-pay",
                "Fixed overhead burn before securing pre-orders or letters of intent"
            ]
            questions = [
                {"question": "What is the single smallest feature you can launch next Monday for ₹20,000 that a customer will pay ₹5,000 for?", "why_shark_asks": "To force ruthless prioritization of revenue over vanity features."},
                {"question": "Can you run this entire operation on low-code / open-source infrastructure for the first 12 months?", "why_shark_asks": "To protect cash runway and founder independence."},
                {"question": "How many warm B2B connections in your current network can you convert into pilot contracts this month?", "why_shark_asks": "To validate zero-CAC founder-led sales."}
            ]

        # Score breakdown
        score_breakdown = {
            "unit_economics": int(score * 0.28),
            "market_size": int(score * 0.24),
            "tech_moat": int(score * 0.24),
            "founder_runway": int(score * 0.24)
        }

        return {
            "shark_id": shark["id"],
            "shark_name": shark["name"],
            "shark_title": shark["real_inspiration"],
            "shark_catchphrase": shark["catchphrase"],
            "voice_settings": shark["voice_settings"],
            "investability_score": score,
            "score_breakdown": score_breakdown,
            "deal_verdict": verdict,
            "roast_text": roast,
            "spoken_script": spoken,
            "red_flags": red_flags,
            "counter_questions": questions
        }

    def chat_venturebot(self, message: str, profile_context: Dict[str, Any], chat_history: List[Dict[str, str]] = None) -> Dict[str, Any]:
        if self.client:
            try:
                system_instruction = f"""
                You are VentureBot, an elite, pragmatic, context-aware AI Co-Founder for an Indian aspiring founder.
                Founder Profile:
                - Name: {profile_context.get('founder_name', 'Aarav')}
                - Current Monthly Salary: ₹{profile_context.get('monthly_salary', 150000):,.0f}
                - Monthly Living Expenses: ₹{profile_context.get('monthly_expenses', 60000):,.0f}
                - Liquid Savings: ₹{profile_context.get('liquid_savings', 400000):,.0f}
                - Buffer Target: {profile_context.get('buffer_months', 9)} months
                - Target Idea: {profile_context.get('startup_idea', 'B2B SaaS')}
                - Industry: {profile_context.get('industry', 'Tech')}
                
                Provide crisp, highly strategic, India-specific counsel. Reference Indian public rails (DPIIT Section 80-IAC, ONDC, GeM, SISFS grant, GST, MCA Pvt Ltd vs LLP) where relevant.
                Return JSON with:
                - reply: string (markdown format with bold keys and structured bullets)
                - quick_suggestions: list of 3 follow-up strategic questions
                - actionable_checklist: list of 3 immediate next steps
                """
                response = self.client.models.generate_content(
                    model="gemini-3.7-flash",
                    contents=f"{system_instruction}\n\nUser Question: {message}"
                )
                text = response.text.strip()
                if "```json" in text:
                    text = text.split("```json")[1].split("```")[0].strip()
                elif "```" in text:
                    text = text.split("```")[1].split("```")[0].strip()
                parsed = json.loads(text)
                parsed["context_vitals_summary"] = {
                    "salary_monthly": profile_context.get("monthly_salary", 150000),
                    "savings": profile_context.get("liquid_savings", 400000),
                    "runway_months": round(profile_context.get("liquid_savings", 400000) / max(1, profile_context.get("monthly_expenses", 60000)), 1)
                }
                return parsed
            except Exception as e:
                logger.warning(f"VentureBot Gemini call failed: {e}. Using intelligent heuristic.")

        return self._heuristic_venturebot(message, profile_context)

    def _heuristic_venturebot(self, message: str, profile: Dict[str, Any]) -> Dict[str, Any]:
        msg = message.lower()
        salary = profile.get("monthly_salary", 150000)
        expenses = profile.get("monthly_expenses", 60000)
        savings = profile.get("liquid_savings", 400000)
        runway_mo = round(savings / max(1, expenses), 1)

        if "pvt" in msg or "llp" in msg or "incorporat" in msg or "legal" in msg:
            reply = (
                f"### ⚖️ **Pvt Ltd vs LLP for Indian Founders**\n\n"
                f"For your startup idea (**{profile.get('startup_idea', 'Tech Venture')}**):\n\n"
                f"1. **Choose Pvt Ltd if**:\n"
                f"   - You plan to raise equity capital from Angels, VCs, or apply for the **SISFS (Startup India Seed Fund Scheme)** grant (₹20L–₹50L).\n"
                f"   - You want **DPIIT Recognition** to claim **Section 80-IAC (100% Tax Holiday for 3 consecutive years)** and Angel Tax exemption.\n"
                f"   - Cost: ~₹12,000–₹18,000 total via SPICe+ MCA portal (inc. 2 DSCs, DIN, PAN/TAN, MoA/AoA).\n\n"
                f"2. **Choose LLP if**:\n"
                f"   - You are bootstrapping with zero external equity, lower compliance burden, and no audit requirement until turnover exceeds ₹40 Lakhs.\n\n"
                f"💡 **Recommendation**: Start as a **Pvt Ltd** from Day 1 to be instantly eligible for SISFS grants and DPIIT GeM tender quotas."
            )
            suggestions = [
                "How do I claim Section 80-IAC tax exemption?",
                "What are the mandatory MCA compliance costs per year?",
                "How to issue ESOPs to early founding team members?"
            ]
            checklist = [
                "Apply for 2 Digital Signature Certificates (DSC) on MCA portal",
                "Reserve company name via RUN / SPICe+ Part A",
                "Draft Object Clause aligned with DPIIT innovation criteria"
            ]

        elif "tax" in msg or "80-iac" in msg or "dpiit" in msg:
            reply = (
                f"### 🛡️ **DPIIT Recognition & Section 80-IAC Tax Exemption Guide**\n\n"
                f"Under the Startup India Initiative, recognized startups can eliminate corporate income tax completely:\n\n"
                f"- **Section 80-IAC**: 100% income tax exemption for **3 consecutive financial years** out of the first 10 years of incorporation.\n"
                f"- **Eligibility**: Incorporated after April 1, 2016 as a Pvt Ltd or LLP with turnover under ₹100 Crores, demonstrating novelty or high employment generation.\n"
                f"- **Inter-Ministerial Board (IMB) Certification**: Required to activate the tax holiday.\n"
                f"- **Angel Tax Relief**: Exemption under Section 56(2)(viib) for investments up to ₹25 Crores.\n\n"
                f"📊 *With your ₹{salary:,.0f}/mo current salary, once you transition full-time, the corporate tax savings on your first ₹50L profits will save ₹12.5L+ in taxes.*"
            )
            suggestions = [
                "What documents are needed for DPIIT recognition?",
                "How to apply for GeM 20% MSME government quotas?",
                "What is the timeline for IMB tax holiday approval?"
            ]
            checklist = [
                "Ensure Company Certificate of Incorporation (CoI) and MoA are ready",
                "Create a 3-minute video pitch demonstrating product novelty",
                "Submit DPIIT application online at startupindia.gov.in"
            ]

        elif "hire" in msg or "agency" in msg or "cto" in msg or "team" in msg:
            reply = (
                f"### 👥 **Hiring vs Agency vs Low-Code / AI Engineering**\n\n"
                f"Given your current liquid savings of **₹{savings:,.0f}** ({runway_mo} months runway at ₹{expenses:,.0f}/mo burn):\n\n"
                f"1. **Never hire a full-time Dev/CTO pre-PMF**: A senior full-stack engineer in Bangalore/Gurugram costs ₹1.2L–₹2.0L/mo, draining your savings in under 3 months.\n"
                f"2. **Avoid traditional dev agencies pre-PMF**: Typical quote: ₹4.5L–₹7.0L with rigid scope changes.\n"
                f"3. **Optimal Route: AI-Assisted Low-Code Architecture**:\n"
                f"   - Use Next.js / FastAPI + Supabase / Cursor AI.\n"
                f"   - Hire top-rated freelancers on Contra/Upwork for milestone-based tasks (UI/UX ₹25k, Complex API ₹35k).\n"
                f"   - Total MVP Build Cost: **₹1,15,000 (Savings of ₹4.35 Lakhs)**.\n"
                f"   - Time to ship: **3 weeks instead of 4 months**."
            )
            suggestions = [
                "Show me the MVP Tech Stack Cost Optimizer breakdown",
                "How to structure equity vesting for a technical co-founder?",
                "Where to find vetted freelance UI/UX designers in India?"
            ]
            checklist = [
                "Draft a 2-page Product Requirements Document (PRD) with user stories",
                "Design interactive Figma wireframes before writing backend code",
                "Set up modular FastAPI/Supabase starter template"
            ]

        elif "swot" in msg or "competitor" in msg or "radar" in msg:
            reply = (
                f"### 🎯 **Competitor SWOT & India Moat Radar**\n\n"
                f"**Venture Focus**: {profile.get('startup_idea', 'AI-Driven Enterprise Solution')}\n\n"
                f"| Dimension | Global Giants (US/EU) | Local Legacy Players | **Your Venture Advantage** |\n"
                f"| :--- | :--- | :--- | :--- |\n"
                f"| **Pricing Model** | $99-$299/mo (Prohibitive in India) | Annual upfront AMC | **₹1,999/mo self-serve / usage-based** |\n"
                f"| **India Rails** | No ONDC / GeM integration | Clunky desktop software | **Native ONDC, GeM & GST APIs** |\n"
                f"| **AI Automation** | Generic LLM wrapper | Zero AI capability | **IndiaAI localized reasoning models** |\n"
                f"| **Time-to-Value** | Weeks of enterprise onboarding | Manual paper setup | **< 5 minutes self-serve activation** |\n\n"
                f"🚀 **Your Unfair Moat**: High-speed digital integration with India's digital public infrastructure."
            )
            suggestions = [
                "How to pitch against legacy enterprise software on GeM?",
                "What is the ideal B2B pricing strategy for Indian SMEs?",
                "How to build a viral product-led growth (PLG) loop?"
            ]
            checklist = [
                "Map out top 3 direct competitors in the Indian market",
                "Interview 5 prospective SME owners on their current pain points",
                "Build a 1-click migration tool from Excel/Tally into your platform"
            ]

        else:
            reply = (
                f"### 🚀 **Strategic Co-Founder Analysis**\n\n"
                f"Hey {profile.get('founder_name', 'Aarav')}, let's look at your venture parameters:\n\n"
                f"- **Current Runway**: **{runway_mo} months** based on ₹{savings:,.0f} savings and ₹{expenses:,.0f}/mo burn.\n"
                f"- **Monthly Salary Surplus**: **₹{(salary - expenses):,.0f}/mo** available for side-venture capital accumulation.\n"
                f"- **Startup Concept**: *{profile.get('startup_idea', 'Tech Venture')}*\n\n"
                f"To accelerate your Safe Resignation Date:\n"
                f"1. **Deploy Low-Code / AI-Assisted MVP**: Cuts tech build cost from ₹3.0L down to ₹1.15L.\n"
                f"2. **Activate 10x Side-Hustle Compressor**: Monetize 10 hrs/week at ₹3,500/hr to add ₹1.4L/mo extra savings.\n"
                f"3. **Tap Non-Dilutive Government Grants**: Prepare the official 7-question **SISFS ₹20L grant** application."
            )
            suggestions = [
                "Calculate my exact Safe Resignation Date in The Launchpad",
                "Generate my 1-Click SISFS ₹20L Grant Application",
                "Run a pitch simulation with the Unit-Economics Shark"
            ]
            checklist = [
                "Lock in your target MVP feature scope in PRD",
                "Verify ONDC margin advantages over traditional marketplaces",
                "Book a 15-minute virtual coffee with a domain mentor in The Inner Circle"
            ]

        return {
            "reply": reply,
            "quick_suggestions": suggestions,
            "actionable_checklist": checklist,
            "context_vitals_summary": {
                "salary_monthly": salary,
                "savings": savings,
                "runway_months": runway_mo
            }
        }

ai_service = AIService()

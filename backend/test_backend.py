import sys
import unittest
from fastapi.testclient import TestClient
from main import app

client = TestClient(app)

class TestVentureBackend(unittest.TestCase):

    def test_health_and_root(self):
        res = client.get("/api/health")
        self.assertEqual(res.status_code, 200)
        self.assertEqual(res.json()["status"], "healthy")

    def test_launchpad_runway_calc(self):
        payload = {
            "monthly_salary": 150000.0,
            "monthly_expenses": 60000.0,
            "liquid_savings": 400000.0,
            "buffer_months": 9,
            "tech_stack": "low_code_ai"
        }
        res = client.post("/api/launchpad/runway-calculate", json=payload)
        self.assertEqual(res.status_code, 200)
        data = res.json()
        self.assertEqual(data["monthly_savings"], 90000.0)
        self.assertEqual(data["total_survival_buffer"], 540000.0)
        self.assertIn("safe_resignation_date", data)
        self.assertGreaterEqual(data["safety_index_score"], 0)

    def test_launchpad_mvp_breakdown(self):
        res = client.get("/api/launchpad/mvp-cost-breakdown?stack_type=low_code_ai")
        self.assertEqual(res.status_code, 200)
        data = res.json()
        self.assertEqual(data["stack_type"], "low_code_ai")
        self.assertGreater(len(data["breakdown"]), 0)
        self.assertGreater(data["cost_savings_vs_custom"], 0)

    def test_launchpad_income_accelerator(self):
        payload = {
            "founder_skills": ["Full-Stack Dev", "AI/ML Engineering"],
            "hours_per_week": 10,
            "hourly_rate_inr": 3500.0,
            "current_runway_months": 12.0
        }
        res = client.post("/api/launchpad/income-accelerator", json=payload)
        self.assertEqual(res.status_code, 200)
        data = res.json()
        self.assertGreater(data["monthly_extra_cashflow"], 100000.0)
        self.assertIn("client_proposal_template", data)

    def test_scaling_ondc_simulate(self):
        payload = {
            "selling_price": 999.0,
            "cogs_cost": 350.0,
            "monthly_units": 500,
            "marketplace_commission_pct": 28.0,
            "ondc_commission_pct": 4.0
        }
        res = client.post("/api/scaling/ondc-simulate", json=payload)
        self.assertEqual(res.status_code, 200)
        data = res.json()
        self.assertGreater(data["ondc_net_margin_pct"], data["marketplace_net_margin_pct"])
        self.assertGreater(data["annual_profit_delta"], 0)

    def test_scaling_gem_tender(self):
        res = client.post("/api/scaling/gem-tender-match", json={"industry": "IT", "dpiit_registered": True})
        self.assertEqual(res.status_code, 200)
        data = res.json()
        self.assertGreaterEqual(len(data["matched_tenders"]), 1)
        self.assertIn("startup_runway_exemptions", data)

    def test_scaling_sisfs_grant(self):
        payload = {
            "startup_name": "VentureX",
            "founder_name": "Aarav Sharma",
            "industry": "B2B SaaS / FinTech",
            "problem_statement": "MSME compliance issues",
            "proposed_solution": "AI compliance engine"
        }
        res = client.post("/api/scaling/sisfs-grant-draft", json=payload)
        self.assertEqual(res.status_code, 200)
        data = res.json()
        self.assertIn("q1_novelty", data["official_7_answers"])
        self.assertIn("export_markdown", data)

    def test_shark_tank_roast(self):
        payload = {
            "pitch_text": "We are building an AI compliance and invoicing tool for Indian MSMEs with 65% gross margins and direct GeM procurement.",
            "shark_id": "hawk",
            "ask_amount_inr": "₹50 Lakhs for 5% Equity"
        }
        res = client.post("/api/shark-tank/pitch", json=payload)
        self.assertEqual(res.status_code, 200)
        data = res.json()
        self.assertEqual(data["shark_id"], "hawk")
        self.assertIn("roast_text", data)
        self.assertIn("spoken_script", data)
        self.assertGreater(data["investability_score"], 0)

    def test_venturebot_chat(self):
        payload = {
            "message": "Should I register as Pvt Ltd or LLP for DPIIT recognition?",
            "founder_context": {
                "founder_name": "Aarav Sharma",
                "monthly_salary": 150000.0,
                "monthly_expenses": 60000.0,
                "liquid_savings": 400000.0,
                "buffer_months": 9,
                "startup_idea": "AI MSME SaaS"
            }
        }
        res = client.post("/api/venturebot/chat", json=payload)
        self.assertEqual(res.status_code, 200)
        data = res.json()
        self.assertIn("Pvt Ltd", data["reply"])
        self.assertGreater(len(data["quick_suggestions"]), 0)

    def test_inner_circle_mentors_and_blueprint(self):
        res = client.get("/api/inner-circle/mentors")
        self.assertEqual(res.status_code, 200)
        self.assertGreaterEqual(len(res.json()), 4)

        b_res = client.post("/api/inner-circle/generate-blueprint", json={
            "founder_name": "Aarav Sharma",
            "monthly_salary": 150000.0,
            "monthly_expenses": 60000.0,
            "liquid_savings": 400000.0,
            "buffer_months": 9,
            "startup_idea": "AI B2B SaaS"
        })
        self.assertEqual(b_res.status_code, 200)
        self.assertIn("deck_10_slides", b_res.json())

if __name__ == "__main__":
    unittest.main()

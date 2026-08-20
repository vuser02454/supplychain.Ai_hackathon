# ⚡ SupplyChain.AI — AI-Powered Supply-Chain Resilience and Decision Orchestration Platform

> **SupplyChain.AI is an AI-powered supply-chain resilience platform that continuously connects demand, inventory, suppliers, procurement, logistics, and payments into a closed decision loop. It detects emerging supply risks, explains their causes, recommends corrective actions, and keeps humans in control of financially significant decisions.**

---

## 🎯 1. Problem

Global supply chains operate in increasingly volatile environments where disruptions cascade across interconnected systems:
- **Unexpected Demand Volatility:** Sudden surges quickly deplete buffer stocks before procurement teams recognize the shift.
- **Stockout & Line-Down Risks:** Critical assembly facilities face millions in downtime penalties when single components fail to arrive on schedule.
- **Single-Source Supplier Dependency:** Reliance on sole-source vendors without dynamic secondary alternatives creates fragility.
- **Procurement Delays:** Manual purchase order drafting, email-based quoting, and slow approval cycles lengthen replenishment lead times.
- **Freight Disruptions & Customs Bottlenecks:** Shipments encounter customs holds or port dwell-time spikes with delayed response times.
- **Fragmented Payment & Settlement Workflows:** Procurement, invoicing, and escrow settlement operate in disconnected silos.
- **Limited Visibility for Smaller Suppliers:** Tier-2 and smaller specialized manufacturers lack real-time digital procurement visibility.

---

## 🛡️ 2. Solution: Problem → Capability Mapping

| Supply Chain Problem | SupplyChain.AI Response | Implementation Status |
| :--- | :--- | :--- |
| **Unexpected demand changes** | AI demand forecasting & consumption velocity tracking | **Implemented (Core)** |
| **Stockout risk** | Predictive inventory intelligence & safety buffer monitors | **Implemented (Core)** |
| **Supplier dependency** | Supplier reliability scorecards + alternative vendor evaluation | **Implemented (Core)** |
| **Procurement delays** | AI-assisted 1-click restock recommendation & PO drafting | **Implemented (Core)** |
| **Uncontrolled AI actions** | Human-in-the-loop multi-tier approval policy | **Implemented (Core)** |
| **Payment fragmentation** | B2B payment & settlement integration (Razorpay Test Mode) | **Implemented (Core)** |
| **Freight disruption** | Real-time freight tracking simulation & exception routing | **Implemented (Core)** |
| **Enterprise data isolation** | Multi-tenant organization architecture & access control | **Implemented (Core)** |
| **Tier-2+ carbon estimation** | Extended ESG carbon tracing across sub-tier suppliers | *Roadmap / Future* |
| **Counterfeit detection** | Cryptographic component serialization & hardware hashing | *Roadmap / Future* |

---

## 🔄 3. The Closed-Loop Decision Workflow

SupplyChain.AI continuously executes a closed decision loop connecting real-time operational events with financial execution:

```mermaid
graph TD
    A[Order / Payment Settlement Event] --> B[Inventory State Recalculation]
    B --> C[AI Demand & Risk Analysis]
    C --> D[Multi-Supplier Evaluation & Trade-offs]
    D --> E[Restock Decision Recommendation]
    E --> F{Approval Policy Check}
    F -->|Financial Threshold Exceeded| G[Human-in-the-Loop Approval]
    F -->|Within Auto Policy| H[Purchase Order Creation]
    G -->|Approved by Executive| H
    H --> I[B2B Payment & Escrow Settlement]
    I --> J[Shipment & Freight Tracking Simulation]
    J --> B
```

```
ORDER / PAYMENT EVENT
        ↓
INVENTORY STATE
        ↓
AI DEMAND + RISK ANALYSIS
        ↓
SUPPLIER EVALUATION
        ↓
RESTOCK RECOMMENDATION
        ↓
HUMAN APPROVAL
        ↓
PURCHASE ORDER
        ↓
PAYMENT
        ↓
SHIPMENT TRACKING
        ↓
UPDATED SUPPLY-CHAIN STATE
```

---

## 💡 4. Why SupplyChain.AI?

Traditional supply-chain dashboards primarily show **what has already happened** through static charts and backward-looking metrics.

**SupplyChain.AI focuses on the next decision.**

```
WHAT HAPPENED  →  Detect  →  Predict  →  Explain  →  Recommend  →  Approve  →  Execute  →  Monitor
```

> *"The platform does not simply visualize supply-chain data; it converts operational events into explainable decisions."*

---

## 🔥 5. Real-World Scenario: Preventing a Stockout

*(Demonstration Scenario with Seeded Enterprise Telemetry)*

1. **Operational Baseline:** A manufacturer normally consumes 80 units/day of high-reliability microchips.
2. **Emerging Demand Surge:** Consumer demand accelerates consumption to 120 units/day.
3. **Inventory Deficit:** Current on-hand stock is 350 units. At 120 units/day, projected stock coverage drops to **approximately 2.9 days**.
4. **Supplier Dilemma:**
   - **Supplier A (Incumbent):** Lower unit cost, 5-day lead time, 92% reliability.
   - **Supplier B (Fast-Track Alternative):** Slightly higher unit cost, 2-day lead time, 97% reliability.
5. **AI Reasoning:** The AI identifies that Supplier A's 5-day lead time guarantees a 2.1-day stockout gap. The AI recommends **Supplier B** because the shorter lead time and higher reliability eliminate stockout penalties despite the unit cost differential.
6. **Human-in-the-Loop Sign-off:** Because the purchase value exceeds the executive threshold, the recommendation enters the Restock Approval queue.
7. **Execution:** The procurement director authorizes the PO with 1 click → Payment settles → Expedited air shipment dispatches → Inventory replenish timeline updates in real-time.

---

## 🤖 6. AI Decision Engine & Architecture

The AI Decision Engine integrates structured operational context from backend models:
- Historical demand velocity & seasonal patterns
- Current on-hand inventory & minimum safety-stock thresholds
- Open inbound shipments & pipeline transit times
- Supplier lead times, defect rates, and historical OTIF scores
- Recent order & payment settlement events

```
+-------------------------------------------------------------+
|               DETERMINISTIC BACKEND LOGIC                   |
|  • Coverage Days = (On-Hand + Inbound) / Daily Consumption  |
|  • Safety Deficit = Min Safety Threshold - Total Coverage    |
|  • Financial Limits = Order Qty * Unit Price                |
+-------------------------------------------------------------+
                              ↓
+-------------------------------------------------------------+
|         AI QUALITATIVE REASONING (Google Gemini)            |
|  • Risk Narrative & Causal Attribution                      |
|  • Supplier Trade-off Justification (Speed vs Cost)         |
|  • Actionable Recommendation & Human Approval Flags         |
+-------------------------------------------------------------+
```

### Deterministic Integrity
> **Important:** Business-critical financial totals, inventory balances, threshold calculations, and authorization limits are computed deterministically in the backend Python runtime. Google Gemini is utilized for contextual risk reasoning, causal explanation, and natural language copilot interaction.

---

## 🌟 7. Core Features & Interconnected Modules

- **🔐 Multi-Tenant Enterprise Login (`/` / `index.html`):**
  Dynamic enterprise directory search (`GET /api/organizations/search?q=`), tenant isolation, and labeled SSO simulation.
- **📊 Executive Decision Dashboard (`/dashboard` / `dashboard.html`):**
  Tenant-isolated telemetry, global node health, OTIF gauges, and AI-prioritized disruption alerts.
- **📦 Inventory Intelligence (`/inventory` / `inventory.html`):**
  Multi-warehouse SKU tracking, turnover rates, holding costs, stockout indicators, and 1-click PO drafting.
- **🚚 Orders & Freight Tracking (`/orders` / `orders.html`):**
  Freight tracking simulation, customs timeline milestones, priority expedited routing, and dispatch creation.
- **🏭 Supplier Performance Scorecards (`/suppliers` / `suppliers.html`):**
  Vendor trust scorecards, defect rate analytics, lead-time reliability, and alternative supplier discovery.
- **🤖 AI Demand Forecasting & Copilot (`/ai-insights` / `ai-insights.html`):**
  Predictive risk analysis, safety-stock reasoning, interactive multi-modal Copilot assistant, and 1-click PO acceptance.
- **✍️ Restock Authorization Desk (`/restock-approval` / `restock-approval.html`):**
  Multi-tier financial authorization, side-by-side vendor quote trade-offs, and 1-click ERP sync.
- **💳 B2B Payment & Settlement Gateway (`/payments` / `payments.html`):**
  Razorpay B2B test mode integration, ACH wire simulation, and institutional escrow settlement simulation.

---

## 🛡️ 8. Human-in-the-Loop Governance & Approval Tiers

SupplyChain.AI enforces governance over high-value financial actions. The AI cannot independently commit capital without configured authorization:

```
AI Recommendation
        ↓
Approval Policy Check
        ↓
Is human sign-off required?
        ↓
YES ──→ Restock Authorization Desk (Human Sign-Off)
        ↓
NO  ──→ Auto-Processing Queue
        ↓
Execute ERP Sync & PO Dispatch
```

### Configurable Authorization Tiers

| Tier | Value Range | Authorization Requirement |
| :--- | :--- | :--- |
| **Tier 1: Standard Reorder** | `< ₹50,000` (`< $5,000`) | Automated replenishment eligible |
| **Tier 2: Manager Review** | `₹50,000 – ₹1,00,000` | Procurement Manager sign-off |
| **Tier 3: Executive Sign-off** | `> ₹1,00,000` (`> $50,000`) | Executive / VP Logistics authorization |

---

## 💳 9. Payment → AI → Supply Chain Closed Loop

A decoupled event architecture processes payment settlement events into operational state changes:

```
Payment Event (Razorpay Test Mode / ACH Wire)
        ↓
SupplyChainEventService (Decoupled Event Handler)
        ↓
Order State Updated (In Transit / Paid & Escrowed)
        ↓
Inventory Pipeline & Deficit Recalculated
        ↓
AI Risk Evaluation Triggered for Affected SKU
        ↓
Restock Recommendation Generated (if safety threshold breached)
        ↓
Human-in-the-Loop Approval Queue (if financial limit exceeded)
```

---

## 🌍 10. Problem Statement Alignment

1. **Single-Point-of-Failure Dependencies:** *(Implemented)* Evaluates alternative vetted suppliers with side-by-side quote trade-offs (lead time vs price vs reliability).
2. **Small & Mid-Tier Supplier Visibility:** *(Implemented)* Digitizes vendor scorecards, historical fulfillment rates, and direct procurement dispatch for smaller partners.
3. **Inventory Waste & Carrying Inefficiency:** *(Implemented)* Balances buffer stock against real-time consumption rates to prevent capital lockup while avoiding stockouts.
4. **Tier-2+ Extended Supply-Chain Tracing:** *(Roadmap)* Tracing raw material provenance and carbon footprints across multi-tier supplier networks.
5. **Counterfeit Detection & Authenticity:** *(Roadmap)* Cryptographic part tracking and digital physical passkeys.

---

## 🏢 11. Multi-Tenant Enterprise Security

- **Authoritative Session Source of Truth:** Authenticated bearer session tokens (`tenant_session_{user_id}_{org_id}`) determine tenant identity on the backend.
- **Cross-Tenant Access Rejection:** Client requests attempting to query resources across organization boundaries are rejected with `HTTP 403 Forbidden`.
- **Database Query Segregation:** All database queries for Orders, Inventory, Suppliers, POs, Approvals, and Payments filter strictly on `Model.organization_id == authenticated_tenant_id`.

---

## 🏆 12. Hackathon MVP Scope

### ✅ Implemented Core (Working)
- Multi-tenant enterprise authentication and live organization search (`/api/organizations/search`)
- Closed-loop payment event processor and inventory state recalculation
- Deterministic safety-stock calculations + Google Gemini AI explainable decision reasoning
- Multi-tier human-in-the-loop Restock Authorization desk (`/restock-approval`)
- Supplier performance scorecards and multi-quote comparison
- Real-time freight tracking simulation and priority expedite routing
- Tenant-scoped B2B payment gateway integration (Razorpay Test Mode Simulation)

### 🔮 Advanced / Roadmap
- Multi-tier sub-tier (Tier-2/3) supplier visibility graphs
- Automated carbon footprint and ESG emission tracking
- Blockchain-backed smart contract escrow on mainnet
- Hardware physical authentication for anti-counterfeit scanning

---

## 📈 13. Success Metrics

The platform tracks and optimizes:
- **Stockout Risk Index:** Probability of stock depletion before next replenishment arrival
- **Inventory Carrying Cost:** Capital locked in buffer storage vs lean replenishment efficiency
- **Procurement Decision Latency:** Time from risk detection to authorized PO dispatch
- **Supplier OTIF (On-Time In-Full):** Historical SLA fulfillment and defect rate tracking
- **Payment-to-Order Dispatch Speed:** Duration between invoice settlement and carrier manifest creation
- **Emergency Expedite Frequency:** Reduction in expedited air freight spending

---

## 🚀 14. Getting Started Locally

### Prerequisites
- Python 3.11+ or Python 3.14+
- `pip` package manager

### 1. Environment Setup

```bash
# Navigate to project directory
cd /path/to/operation-master

# Create and activate virtual environment
python3 -m venv .venv
source .venv/bin/activate

# Install dependencies
pip install -r requirements.txt

# Configure environment variables (optional)
cp .env.example .env
```

### 2. Start the Server

```bash
python main.py
```

- 🌐 **Web Portal:** [http://localhost:8000](http://localhost:8000)
- 📊 **Executive Dashboard:** [http://localhost:8000/dashboard](http://localhost:8000/dashboard)
- 📚 **Swagger API Docs:** [http://localhost:8000/docs](http://localhost:8000/docs)
- 📖 **ReDoc API Documentation:** [http://localhost:8000/redoc](http://localhost:8000/redoc)
- 🩺 **Health Check:** [http://localhost:8000/api/health](http://localhost:8000/api/health)

---

## 👥 15. Seeded Demo Accounts

> **⚠️ DEMO ONLY — NOT FOR PRODUCTION USE**

| Organization | Domain | Demo Email | Password | Role |
| :--- | :--- | :--- | :--- | :--- |
| **Tata Motors** | `tatamotors.com` | `rajesh.kumar@tatamotors.com` | `admin123` | VP of Supply Chain & EV Logistics |
| **Reliance Industries** | `ril.com` | `priya.sharma@ril.com` | `admin123` | Chief Procurement Officer |
| **Infosys** | `infosys.com` | `rohit.mehta@infosys.com` | `admin123` | Global Infrastructure Director |
| **Wipro** | `wipro.com` | `ananya.deshmukh@wipro.com` | `admin123` | Head of Hardware Procurement |
| **Nova Manufacturing** | `novamfg.com` | `alex.vance@novamfg.com` | `admin123` | VP of Global Logistics |
| **Demo Enterprise** | `enterprise.com` | `admin@enterprise.com` | `admin123` | Global Operations Director |

---

## 📡 16. REST API Reference

| Tag | Endpoint | Method | Description |
| :--- | :--- | :--- | :--- |
| **Organizations** | `/api/organizations/search?q=` | `GET` | Search registered enterprise tenants |
| **Organizations** | `/api/organizations/{org_id}` | `GET` | Retrieve organization details |
| **Auth** | `/api/auth/login` | `POST` | Multi-tenant login with boundary verification |
| **Auth** | `/api/auth/me` | `GET` | Get authenticated user & tenant context |
| **Orders** | `/api/orders` | `GET` / `POST` | List or create tenant-scoped orders |
| **Orders** | `/api/orders/{id}/expedite` | `POST` | Request priority freight expedite |
| **Inventory** | `/api/inventory` | `GET` | Query tenant warehouse SKU balances |
| **Suppliers** | `/api/suppliers` | `GET` | Query tenant supplier scorecards |
| **Approvals** | `/api/approvals` | `GET` | Query pending restock purchase orders |
| **Approvals** | `/api/approvals/{id}/approve` | `POST` | Authorize restock PO into active order |
| **AI Copilot** | `/api/ai/copilot` | `POST` | Contextual AI decision analysis |
| **Payments** | `/api/payments/transactions` | `GET` | Audit log of settled transactions |
| **Payments** | `/api/payments/capture` | `POST` | Process payment event into decision loop |

---

## 📁 17. Project Structure

```
├── main.py                                            # Unified application launcher
├── supplychain.js                                     # Client-side multi-tenant engine & state sync
├── global_supply_map.jpg                              # Telemetry visual backdrop
├── index.html                                         # Multi-Tenant Login Portal
├── dashboard.html                                     # Executive Decision Dashboard
├── inventory.html                                     # Inventory Intelligence
├── orders.html                                         # Orders & Freight Tracking Simulation
├── suppliers.html                                     # Supplier Scorecards & Performance
├── ai-insights.html                                   # AI Demand Forecasting & Copilot
├── restock-approval.html                              # Human-in-the-Loop Restock Authorization
├── payments.html                                      # B2B Payment & Settlement Gateway
├── .env.example                                       # Environment variable template
├── backend/
│   ├── main.py                                        # FastAPI Application Server
│   ├── database.py                                    # SQLAlchemy SQLite Database Session & Engine
│   ├── models.py                                      # Multi-Tenant Database Models
│   ├── schemas.py                                     # Pydantic Contract Schemas
│   ├── seed_data.py                                   # Database Seeder & Mock Data Initializer
│   ├── auth_utils.py                                  # Authoritative Token & Tenant Resolution
│   ├── event_service.py                               # Closed-Loop Event & Risk Processor
│   ├── organization_service.py                        # Organization Directory Service
│   ├── ai_service.py                                  # Gemini AI Copilot & Decision Engine
│   └── routers/
│       ├── organizations.py                           # Tenant Directory APIs
│       ├── auth.py                                    # Authentication APIs
│       ├── orders.py                                  # Order & Freight APIs
│       ├── inventory.py                               # Inventory Intelligence APIs
│       ├── suppliers.py                               # Supplier Scorecard APIs
│       ├── approvals.py                               # Human-in-the-Loop Approval APIs
│       ├── ai.py                                      # Decision Copilot APIs
│       └── payments.py                                # B2B Payment Event APIs
└── requirements.txt                                   # Python Dependencies
```

---

© 2026 SupplyChain.AI Enterprise. All rights reserved.

# ⚡ SupplyChain.AI — Enterprise Platform

An autonomous, AI-driven supply chain orchestration platform featuring predictive inventory intelligence, real-time freight tracking, supplier performance analytics, and dynamic restock approval workflows.

The entire UI/UX design system was designed and generated using **Google Stitch MCP** with Gemini 3.1 Pro / Flash models.

---

## 🌟 Key Features & Modules

- **🔐 Enterprise Authentication (`index.html` / `supplychain_2_login___supplychain_ai.html`)**
  - High-security login with corporate SSO, hardware key / biometric passkey support, and real-time global telemetry visual.
- **📊 Executive Dashboard (`supplychain_4_dashboard___supplychain_ai.html`)**
  - Real-time OTIF (On-Time In-Full) tracking, supply chain elasticity gauges, global node health, and autonomous disruption alerts.
- **🤖 AI Demand Forecasting & Restock (`supplychain_13_ai_recommendation___supplychai.html`)**
  - Machine-learning driven demand prediction, autonomous safety-stock calculations, and purchase order drafting.
- **📦 Inventory Intelligence (`supplychain_3_inventory___supplychain_ai.html`)**
  - Multi-warehouse SKU balances, turnover rates, storage cost analysis, and stockout risk indicators.
- **🚚 Orders & Freight Tracking (`supplychain_8_orders___supplychain_ai.html`)**
  - Live GPS transit monitoring, customs milestone clearance, and automated freight exception routing.
- **🏭 Supplier Performance Management (`supplychain_14_suppliers___supplychain_ai.html`)**
  - Vendor scorecards, historical defect rate analytics, SLA fulfillment, and contract compliance.
- **✍️ Restock Approval Workflows (`supplychain_6_restock_approval___supplychain.html`)**
  - Multi-tier financial threshold authorization, automated vendor quote comparison, and instant ERP sync.

---

## 🛠️ Tech Stack & Architecture

- **UI & Design System:** Tailored Dark-Theme Enterprise Glassmorphism (Tailwind CSS, Geist & Inter Typography, Material Symbols)
- **Design Generation:** Google Stitch MCP (`https://stitch.googleapis.com/mcp`)
- **Backend API:** FastAPI / Uvicorn (Python 3.11+)
- **Database:** SQLite / SQLAlchemy ORM
- **AI Engine:** Google GenAI / Gemini 3.1 SDK

---

## 🚀 Quick Start

### 1. Prerequisites
- Python 3.11+
- Node.js 18+ (for frontend development)

### 2. Installation

Clone the repository and install the Python dependencies:

```bash
# Create and activate virtual environment
python3 -m venv backend/venv
source backend/venv/bin/activate

# Install dependencies
pip install -r requirements.txt
```

### 3. Running Locally

#### **Option A: Live UI Preview Server (Recommended for instant UI browsing)**
```bash
# Start local static server
python3 -m http.server 3000
```
Open **[http://localhost:3000](http://localhost:3000)** in your browser.

#### **Option B: Running the Full Stack Application**

1. **Backend Server (FastAPI):**
```bash
cd backend
source venv/bin/activate
uvicorn main:app --reload --port 8000
```
API Documentation will be accessible at: `http://localhost:8000/docs`

2. **Frontend App (React / Vite):**
```bash
cd frontend
npm install
npm run dev
```

---

## 📁 Project Structure

```
├── README.md                                          # Project documentation
├── requirements.txt                                   # Python dependencies
├── index.html                                         # Default entry point (Authentication Portal)
├── global_supply_map.jpg                              # High-resolution telemetry background
├── supplychain_2_login___supplychain_ai.html          # Authentication screen
├── supplychain_4_dashboard___supplychain_ai.html      # Executive Dashboard
├── supplychain_3_inventory___supplychain_ai.html      # Inventory Intelligence
├── supplychain_8_orders___supplychain_ai.html          # Orders & Logistics
├── supplychain_14_suppliers___supplychain_ai.html      # Supplier Performance
├── supplychain_13_ai_recommendation___supplychai.html # AI Insights & Forecasting
├── supplychain_6_restock_approval___supplychain.html  # Restock Approval Workflow
├── backend/                                           # FastAPI backend services
│   ├── main.py
│   ├── models.py
│   ├── schemas.py
│   ├── database.py
│   ├── ai_service.py
│   └── routers/
└── frontend/                                          # React / Vite SPA frontend
```

---

## 🔒 Security & Compliance

- Corporate SSO & Passkey integration ready
- Configured for role-based access control (RBAC)
- Clean architecture separating presentation layer and predictive telemetry

---

© 2026 SupplyChain.AI Enterprise. All rights reserved.

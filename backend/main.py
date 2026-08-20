from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
import uvicorn
from database import engine, Base
from routers import launchpad, scaling, shark_tank, venturebot, inner_circle, profile, payments

# Create all tables on startup
Base.metadata.create_all(bind=engine)

app = FastAPI(
    title="SupplyChain.AI & Venture API",
    description="Enterprise Supply Chain Intelligence, B2B Settlement Gateway & AI Startup Operating System.",
    version="1.1.0"
)

# Configure CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Include API Routers
app.include_router(payments.router)
app.include_router(launchpad.router)
app.include_router(scaling.router)
app.include_router(shark_tank.router)
app.include_router(venturebot.router)
app.include_router(inner_circle.router)
app.include_router(profile.router)

@app.get("/")
def root():
    return {
        "status": "online",
        "app": "Venture: AI-Powered Startup Architect",
        "docs_url": "/docs",
        "modules": [
            "1. The Launchpad (Time-to-Venture Freedom Countdown)",
            "2. The Scaling Engine (ONDC, GeM, IndiaAI, SISFS Grants)",
            "3. Voice-Enabled AI Shark Tank Arena (4 Personalities + Web Speech)",
            "4. VentureBot (Context-Aware Co-Founder)",
            "5. The Inner Circle (Mentorship & 1-Click Blueprint)"
        ]
    }

@app.get("/api/health")
def health_check():
    return {"status": "healthy", "service": "venture-core-backend"}

if __name__ == "__main__":
    uvicorn.run("main:app", host="0.0.0.0", port=8000, reload=True)

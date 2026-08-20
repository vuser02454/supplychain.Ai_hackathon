from sqlalchemy import Column, Integer, String, Float, Text, DateTime, JSON
from datetime import datetime
from database import Base

class FounderProfile(Base):
    __tablename__ = "founder_profiles"

    id = Column(Integer, primary_key=True, index=True)
    founder_name = Column(String(100), default="Aarav Sharma")
    monthly_salary = Column(Float, default=150000.0)
    monthly_expenses = Column(Float, default=60000.0)
    liquid_savings = Column(Float, default=400000.0)
    buffer_months = Column(Integer, default=9)
    startup_idea = Column(Text, default="AI-Powered B2B Compliance & Automated Invoicing for Indian MSMEs")
    industry = Column(String(50), default="B2B SaaS / FinTech")
    tech_stack_choice = Column(String(50), default="low_code_ai")
    founder_skills = Column(String(255), default="Full-Stack Dev, AI/ML Engineering, Product Architecture")
    updated_at = Column(DateTime, default=datetime.utcnow, onupdate=datetime.utcnow)

class PitchSession(Base):
    __tablename__ = "pitch_sessions"

    id = Column(Integer, primary_key=True, index=True)
    pitch_text = Column(Text, nullable=False)
    shark_id = Column(String(50), nullable=False)
    shark_name = Column(String(100), nullable=False)
    investability_score = Column(Integer, default=75)
    verdict = Column(String(50), default="CONDITIONAL OFFER")
    roast_text = Column(Text, nullable=False)
    red_flags = Column(JSON, default=list)
    counter_questions = Column(JSON, default=list)
    score_breakdown = Column(JSON, default=dict)
    created_at = Column(DateTime, default=datetime.utcnow)

class CoffeeBooking(Base):
    __tablename__ = "coffee_bookings"

    id = Column(Integer, primary_key=True, index=True)
    mentor_id = Column(String(50), nullable=False)
    mentor_name = Column(String(100), nullable=False)
    mentor_role = Column(String(150), nullable=False)
    founder_name = Column(String(100), default="Aarav Sharma")
    proposed_date = Column(String(50), nullable=False)
    proposed_time = Column(String(50), nullable=False)
    cold_pitch = Column(Text, nullable=False)
    agenda_bullets = Column(JSON, default=list)
    simulated_response = Column(Text, nullable=False)
    status = Column(String(50), default="CONFIRMED")
    created_at = Column(DateTime, default=datetime.utcnow)

class GrantApplication(Base):
    __tablename__ = "grant_applications"

    id = Column(Integer, primary_key=True, index=True)
    scheme_name = Column(String(100), default="Startup India Seed Fund Scheme (SISFS)")
    grant_amount = Column(String(50), default="₹20,00,000")
    idea_title = Column(String(200), nullable=False)
    answers = Column(JSON, default=dict)
    created_at = Column(DateTime, default=datetime.utcnow)

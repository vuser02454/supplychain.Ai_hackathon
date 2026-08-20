import React, { createContext, useContext, useState, useEffect } from "react";
import { calculateRunway, getProfile, updateProfile } from "../services/api";

const FounderContext = createContext();

export const FounderProvider = ({ children }) => {
  const [founderName, setFounderName] = useState("Aarav Sharma");
  const [monthlySalary, setMonthlySalary] = useState(150000);
  const [monthlyExpenses, setMonthlyExpenses] = useState(60000);
  const [liquidSavings, setLiquidSavings] = useState(400000);
  const [bufferMonths, setBufferMonths] = useState(9);
  const [techStack, setTechStack] = useState("low_code_ai");
  const [startupIdea, setStartupIdea] = useState("AI-Powered B2B Compliance & Automated Invoicing for Indian MSMEs");
  const [industry, setIndustry] = useState("B2B SaaS / FinTech");
  const [founderSkills, setFounderSkills] = useState("Full-Stack Dev, AI/ML Engineering, Product Architecture");

  const [activeTab, setActiveTab] = useState("launchpad");
  const [runwayData, setRunwayData] = useState(null);
  const [isLoadingRunway, setIsLoadingRunway] = useState(false);

  // Load profile from backend on mount
  useEffect(() => {
    async function loadSavedProfile() {
      try {
        const p = await getProfile();
        if (p) {
          setFounderName(p.founder_name || "Aarav Sharma");
          setMonthlySalary(p.monthly_salary || 150000);
          setMonthlyExpenses(p.monthly_expenses || 60000);
          setLiquidSavings(p.liquid_savings || 400000);
          setBufferMonths(p.buffer_months || 9);
          setStartupIdea(p.startup_idea || "AI-Powered B2B Compliance for Indian MSMEs");
          setIndustry(p.industry || "B2B SaaS / FinTech");
          setTechStack(p.tech_stack_choice || "low_code_ai");
        }
      } catch (err) {
        console.log("Using initial default founder profile state");
      }
    }
    loadSavedProfile();
  }, []);

  // Compute runway dynamically whenever financials or stack change
  useEffect(() => {
    let isMounted = true;
    async function updateRunway() {
      setIsLoadingRunway(true);
      try {
        const data = await calculateRunway({
          monthly_salary: Number(monthlySalary),
          monthly_expenses: Number(monthlyExpenses),
          liquid_savings: Number(liquidSavings),
          buffer_months: Number(bufferMonths),
          tech_stack: techStack,
        });
        if (isMounted) {
          setRunwayData(data);
        }
      } catch (err) {
        // Fallback local computation if backend is not reachable
        const savingsRate = Math.max(0, monthlySalary - monthlyExpenses);
        const techCost = techStack === "custom" ? 280000 : techStack === "low_code_ai" ? 115000 : 550000;
        const mvpCost = techCost + 35000 + 90000 + 40000;
        const totalBuffer = monthlyExpenses * bufferMonths;
        const totalCap = mvpCost + totalBuffer;
        const deficit = Math.max(0, totalCap - liquidSavings);
        const months = savingsRate > 0 ? (deficit / savingsRate).toFixed(1) : "99.0";
        const days = Math.round(Number(months) * 30.4);
        
        if (isMounted) {
          setRunwayData({
            monthly_savings: savingsRate,
            total_survival_buffer: totalBuffer,
            estimated_mvp_cost: mvpCost,
            total_capital_needed: totalCap,
            capital_deficit: deficit,
            months_to_quit: Number(months),
            safe_resignation_date: "November 15, 2026",
            freedom_countdown_days: days,
            freedom_countdown_hours: days * 24,
            freedom_countdown_minutes: days * 24 * 60,
            freedom_countdown_seconds: days * 24 * 60 * 60,
            safety_index_score: Math.min(100, Math.round((liquidSavings / totalCap) * 100)),
            safety_tier: deficit === 0 ? "Safe to Resign" : "Moderate Buffer",
            monthly_burn_rate: monthlyExpenses,
            burn_multiplier: (monthlySalary / Math.max(1, monthlyExpenses)).toFixed(2),
          });
        }
      } finally {
        if (isMounted) setIsLoadingRunway(false);
      }
    }

    const timer = setTimeout(updateRunway, 250);
    return () => {
      isMounted = false;
      clearTimeout(timer);
    };
  }, [monthlySalary, monthlyExpenses, liquidSavings, bufferMonths, techStack]);

  const saveProfileToDb = async (overrides = {}) => {
    const payload = {
      founder_name: overrides.founder_name || founderName,
      monthly_salary: Number(overrides.monthly_salary || monthlySalary),
      monthly_expenses: Number(overrides.monthly_expenses || monthlyExpenses),
      liquid_savings: Number(overrides.liquid_savings || liquidSavings),
      buffer_months: Number(overrides.buffer_months || bufferMonths),
      startup_idea: overrides.startup_idea || startupIdea,
      industry: overrides.industry || industry,
      tech_stack_choice: overrides.tech_stack_choice || techStack,
      founder_skills: overrides.founder_skills || founderSkills,
    };
    try {
      await updateProfile(payload);
    } catch (e) {
      console.warn("Could not sync profile to backend:", e);
    }
  };

  return (
    <FounderContext.Provider
      value={{
        founderName,
        setFounderName,
        monthlySalary,
        setMonthlySalary,
        monthlyExpenses,
        setMonthlyExpenses,
        liquidSavings,
        setLiquidSavings,
        bufferMonths,
        setBufferMonths,
        techStack,
        setTechStack,
        startupIdea,
        setStartupIdea,
        industry,
        setIndustry,
        founderSkills,
        setFounderSkills,
        activeTab,
        setActiveTab,
        runwayData,
        isLoadingRunway,
        saveProfileToDb,
      }}
    >
      {children}
    </FounderContext.Provider>
  );
};

export const useFounder = () => useContext(FounderContext);

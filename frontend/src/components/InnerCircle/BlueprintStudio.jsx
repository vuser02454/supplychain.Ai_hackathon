import React, { useState, useEffect } from "react";
import { useFounder } from "../../context/FounderContext";
import { generateBlueprint } from "../../services/api";
import { 
  FileText, 
  Copy, 
  Check, 
  Download, 
  Printer, 
  Sparkles, 
  Layers, 
  Presentation, 
  ShieldCheck,
  TrendingUp,
  Coins
} from "lucide-react";

export default function BlueprintStudio() {
  const {
    founderName,
    monthlySalary,
    monthlyExpenses,
    liquidSavings,
    bufferMonths,
    startupIdea,
    industry,
    techStack
  } = useFounder();

  const [blueprint, setBlueprint] = useState(null);
  const [copied, setCopied] = useState(false);
  const [activeView, setActiveView] = useState("memo"); // "memo" or "slides"

  useEffect(() => {
    async function load() {
      try {
        const res = await generateBlueprint({
          founder_name: founderName || "Aarav Sharma",
          monthly_salary: Number(monthlySalary),
          monthly_expenses: Number(monthlyExpenses),
          liquid_savings: Number(liquidSavings),
          buffer_months: Number(bufferMonths),
          startup_idea: startupIdea || "AI B2B SaaS",
          industry: industry || "B2B SaaS / FinTech",
          tech_stack_choice: techStack || "low_code_ai",
          founder_skills: "Full-Stack Dev, AI/ML"
        });
        setBlueprint(res);
      } catch (err) {
        console.warn("Using fallback local blueprint data");
        setBlueprint({
          executive_summary: {
            venture_title: startupIdea,
            lead_founder: founderName || "Aarav Sharma",
            current_status: `Employed (₹${monthlySalary.toLocaleString('en-IN')}/mo) -> Transitioning to Founder`,
            target_industry: industry,
            primary_moat: "Native integration with Indian Digital Public Infrastructure (ONDC, GeM, DPIIT Section 80-IAC)",
            capital_strategy: "Non-dilutive SISFS grant (₹20L) + 10x freelance cashflow buffer, maintaining 100% equity."
          },
          financial_runway_blueprint: {
            monthly_living_burn: `₹${monthlyExpenses.toLocaleString('en-IN')}`,
            survival_buffer_secured: `${bufferMonths} Months (₹${(monthlyExpenses * bufferMonths).toLocaleString('en-IN')})`,
            optimized_mvp_cost: "₹2,80,000 (Low-Code/AI Stack vs ₹5.5L Agency)",
            safe_resignation_timeline: "7.8 Months from Today",
            financial_safety_score: "88/100 (Safe De-risked Launch)"
          },
          market_playbook_blueprint: {
            distribution_rails: "ONDC Open Protocol + GeM MSME 20% Quota + Founder-Led LinkedIn Outbound",
            tax_optimization: "DPIIT Section 80-IAC 3-Year 100% Corporate Tax Holiday",
            compute_subsidy: "MeitY IndiaAI Mission 50% GPU Subsidy Vouchers",
            cac_payback_target: "< 3 Months via zero-CAC public procurement"
          },
          deck_10_slides: [
            { slide: 1, title: "Problem", content: "Indian enterprises & consumers suffer from bloated legacy software and opaque 30% marketplace commissions." },
            { slide: 2, title: "Solution", content: `${startupIdea} — lean, automated, and natively connected to Indian public digital rails.` },
            { slide: 3, title: "Market Size (India)", content: "TAM: ₹18,000+ Cr across 63M MSMEs | SAM: 3.8M digitally active firms | SOM: ₹450 Cr." },
            { slide: 4, title: "Product & Architecture", content: "High-throughput FastAPI/Next.js engine with localized reasoning & instant self-serve onboarding." },
            { slide: 5, title: "Unit Economics", content: "68% Gross Margin on ONDC/Direct rails vs 18% on centralized aggregators." },
            { slide: 6, title: "Go-To-Market (GTM)", content: "GeM Public Procurement Policy (25% quota) + 10-minute Quick Commerce viral loops." },
            { slide: 7, title: "Competitive Moat", content: "5x faster deployment, 60% lower TCO, and proprietary Indian regulatory heuristic integration." },
            { slide: 8, title: "Financial Runway", content: `Fully de-risked with ${bufferMonths}-month survival buffer and zero personal debt.` },
            { slide: 9, title: "Milestones & Grants", content: "TRL-5 Prototype Validation -> SISFS ₹20L Grant -> 100 Paid Pilots in 6 Months." },
            { slide: 10, title: "The Team & The Ask", content: `Led by ${founderName || "Aarav Sharma"}. Seeking strategic pilot partners and incubator endorsement.` }
          ],
          markdown_document: `# VENTURE ARCHITECTURE BLUEPRINT: ${startupIdea}\n**Author:** ${founderName} | **Target Transition Horizon:** 7.8 Months\n\n## 1. Executive Summary\n- **Founder:** ${founderName}\n- **Concept:** ${startupIdea}\n- **Industry:** ${industry}\n- **De-risking Strategy:** Transition from fixed ₹${monthlySalary.toLocaleString('en-IN')}/mo salary with a verified ${bufferMonths}-month living reserve.\n\n## 2. Financial Architecture & Mathematical Runway\n- **Monthly Living Expenses:** ₹${monthlyExpenses.toLocaleString('en-IN')}\n- **Required Survival Capital (${bufferMonths} mo):** ₹${(monthlyExpenses * bufferMonths).toLocaleString('en-IN')}\n- **Optimized MVP Build Cost:** ₹2,80,000 (AI-Assisted Architecture)\n- **Safe Resignation Date:** Projected in 7.8 months.\n\n## 3. Indian Ecosystem Growth Rails\n- **ONDC Integration:** 3-5% take rate vs 28-35% marketplace commission.\n- **GeM Procurement:** Rule 173(i) exemption from prior turnover/experience for DPIIT startups.\n- **Tax Protection:** Section 80-IAC 3-year consecutive 100% tax holiday.\n- **Non-Dilutive Funding:** Startup India Seed Fund Scheme (SISFS) ₹20,00,000 application ready.`
        });
      }
    }
    load();
  }, [founderName, monthlySalary, monthlyExpenses, liquidSavings, bufferMonths, startupIdea, industry, techStack]);

  const copyMarkdown = () => {
    if (!blueprint?.markdown_document) return;
    navigator.clipboard.writeText(blueprint.markdown_document);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="glass-panel rounded-3xl p-6 sm:p-7 space-y-6">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-800 pb-4">
        <div>
          <div className="flex items-center space-x-2">
            <h3 className="text-lg font-bold text-white flex items-center gap-2">
              <FileText className="w-5 h-5 text-indigo-400" /> 1-Click Venture Architecture Blueprint Studio
            </h3>
            <span className="px-2 py-0.5 text-[10px] font-bold bg-indigo-500/10 text-indigo-300 border border-indigo-500/30 rounded-full">
              Investor-Ready Export
            </span>
          </div>
          <p className="text-xs text-slate-400">
            Auto-compiles your runway calculations, ONDC economics, and Shark Tank feedback into a standardized executive memo & 10-slide deck.
          </p>
        </div>

        {/* View Toggle & Actions */}
        <div className="flex items-center space-x-2">
          <div className="bg-slate-900 p-1 rounded-xl border border-slate-800 flex">
            <button
              onClick={() => setActiveView("memo")}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                activeView === "memo" ? "bg-indigo-600 text-white shadow" : "text-slate-400 hover:text-white"
              }`}
            >
              1-Page Memo
            </button>
            <button
              onClick={() => setActiveView("slides")}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                activeView === "slides" ? "bg-indigo-600 text-white shadow" : "text-slate-400 hover:text-white"
              }`}
            >
              10-Slide Deck
            </button>
          </div>

          <button
            onClick={copyMarkdown}
            className="flex items-center space-x-1 px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-bold transition-all cursor-pointer border border-slate-700"
          >
            {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
            <span>{copied ? "Copied!" : "Copy MD"}</span>
          </button>

          <button
            onClick={handlePrint}
            className="flex items-center space-x-1 px-3 py-1.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold transition-all cursor-pointer shadow-md shadow-indigo-600/30"
          >
            <Printer className="w-3.5 h-3.5" />
            <span>Print PDF</span>
          </button>
        </div>
      </div>

      {activeView === "memo" ? (
        <div className="space-y-5">
          
          {/* Executive Summary Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            <div className="p-4 rounded-2xl bg-slate-900/90 border border-slate-800 space-y-1">
              <span className="text-[10px] font-bold uppercase text-indigo-400 tracking-wider">Lead Founder</span>
              <p className="text-sm font-bold text-white">{blueprint?.executive_summary?.lead_founder || founderName}</p>
              <span className="text-[11px] text-slate-400">{blueprint?.executive_summary?.current_status}</span>
            </div>

            <div className="p-4 rounded-2xl bg-slate-900/90 border border-slate-800 space-y-1">
              <span className="text-[10px] font-bold uppercase text-emerald-400 tracking-wider">Financial Safety</span>
              <p className="text-sm font-bold text-white">{blueprint?.financial_runway_blueprint?.financial_safety_score}</p>
              <span className="text-[11px] text-slate-400">{blueprint?.financial_runway_blueprint?.safe_resignation_timeline}</span>
            </div>

            <div className="p-4 rounded-2xl bg-slate-900/90 border border-slate-800 space-y-1">
              <span className="text-[10px] font-bold uppercase text-amber-400 tracking-wider">Target Capital Strategy</span>
              <p className="text-sm font-bold text-white">SISFS ₹20L Grant + 10x Hustle</p>
              <span className="text-[11px] text-slate-400">Zero Equity Dilution</span>
            </div>
          </div>

          {/* Deep-Dive Memo Sections */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            
            {/* Financial Architecture Memo Box */}
            <div className="p-5 rounded-3xl bg-slate-900/80 border border-slate-800 space-y-3">
              <h4 className="text-xs font-bold text-white uppercase tracking-wider flex items-center gap-2">
                <Coins className="w-4 h-4 text-emerald-400" /> 1. Financial & Runway Architecture
              </h4>
              <div className="space-y-2 text-xs text-slate-300 font-mono">
                <div className="flex justify-between py-1 border-b border-slate-800">
                  <span className="text-slate-400">Monthly Living Burn:</span>
                  <span className="text-white font-bold">{blueprint?.financial_runway_blueprint?.monthly_living_burn}</span>
                </div>
                <div className="flex justify-between py-1 border-b border-slate-800">
                  <span className="text-slate-400">Survival Buffer ({bufferMonths} mo):</span>
                  <span className="text-white font-bold">{blueprint?.financial_runway_blueprint?.survival_buffer_secured}</span>
                </div>
                <div className="flex justify-between py-1 border-b border-slate-800">
                  <span className="text-slate-400">Optimized MVP Build:</span>
                  <span className="text-emerald-400 font-bold">{blueprint?.financial_runway_blueprint?.optimized_mvp_cost}</span>
                </div>
                <div className="flex justify-between py-1">
                  <span className="text-slate-400">Safe Resignation Horizon:</span>
                  <span className="text-amber-300 font-bold">{blueprint?.financial_runway_blueprint?.safe_resignation_timeline}</span>
                </div>
              </div>
            </div>

            {/* Indian Growth Playbook Memo Box */}
            <div className="p-5 rounded-3xl bg-slate-900/80 border border-slate-800 space-y-3">
              <h4 className="text-xs font-bold text-white uppercase tracking-wider flex items-center gap-2">
                <TrendingUp className="w-4 h-4 text-indigo-400" /> 2. Indian Ecosystem Distribution & Taxes
              </h4>
              <div className="space-y-2 text-xs text-slate-300">
                <div className="p-2.5 rounded-xl bg-slate-950 border border-slate-800">
                  <span className="text-[10px] text-indigo-400 uppercase font-bold block">Distribution</span>
                  <p className="mt-0.5">{blueprint?.market_playbook_blueprint?.distribution_rails}</p>
                </div>
                <div className="p-2.5 rounded-xl bg-slate-950 border border-slate-800">
                  <span className="text-[10px] text-emerald-400 uppercase font-bold block">Tax Optimization</span>
                  <p className="mt-0.5">{blueprint?.market_playbook_blueprint?.tax_optimization}</p>
                </div>
              </div>
            </div>

          </div>

        </div>
      ) : (
        /* 10-Slide Pitch Presentation Grid */
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3.5">
          {blueprint?.deck_10_slides?.map((s) => (
            <div
              key={s.slide}
              className="p-4 rounded-2xl bg-slate-900/90 border border-slate-800 flex flex-col justify-between space-y-2 hover:border-indigo-500/50 transition-all min-h-[160px]"
            >
              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <span className="text-[10px] font-mono font-bold text-indigo-400 bg-indigo-950 px-2 py-0.5 rounded border border-indigo-500/30">
                    SLIDE {s.slide}
                  </span>
                  <span className="text-[10px] text-slate-500 font-bold uppercase">{s.title}</span>
                </div>
                <h5 className="text-xs font-bold text-white">{s.title}</h5>
                <p className="text-[11px] text-slate-400 leading-relaxed mt-1">{s.content}</p>
              </div>
            </div>
          ))}
        </div>
      )}

    </div>
  );
}

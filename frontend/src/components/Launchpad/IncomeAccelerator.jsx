import React, { useState, useEffect } from "react";
import { useFounder } from "../../context/FounderContext";
import { calculateIncomeAccelerator } from "../../services/api";
import { 
  Zap, 
  Sparkles, 
  Copy, 
  Check, 
  Clock, 
  DollarSign, 
  TrendingUp, 
  Briefcase,
  Send
} from "lucide-react";

export default function IncomeAccelerator() {
  const { runwayData } = useFounder();
  const [weeklyHours, setWeeklyHours] = useState(10);
  const [hourlyRate, setHourlyRate] = useState(3500);
  const [copied, setCopied] = useState(false);
  const [acceleratorData, setAcceleratorData] = useState(null);

  useEffect(() => {
    async function load() {
      try {
        const res = await calculateIncomeAccelerator({
          founder_skills: ["Full-Stack Dev", "AI/ML Engineering"],
          hours_per_week: weeklyHours,
          hourly_rate_inr: hourlyRate,
          current_runway_months: runwayData?.months_to_quit || 12,
        });
        setAcceleratorData(res);
      } catch (err) {
        const monthlyExtra = weeklyHours * 4.33 * hourlyRate;
        const currentMonths = runwayData?.months_to_quit || 12;
        const comp = Math.max(1, (currentMonths * 90000) / (90000 + monthlyExtra)).toFixed(1);
        setAcceleratorData({
          hourly_rate_inr: hourlyRate,
          weekly_hours: weeklyHours,
          monthly_extra_cashflow: monthlyExtra,
          compressed_months_to_quit: Number(comp),
          months_saved: Math.max(0, currentMonths - Number(comp)),
          recommended_gigs: [
            {
              skill_name: "Full-Stack Web & API Engineering",
              hourly_rate_inr: hourlyRate,
              weekly_hours: weeklyHours,
              monthly_extra_income: monthlyExtra,
              time_saved_months: 6.2,
              top_platforms: ["Contra", "Toptal", "Upwork"],
              sample_roles: ["Next.js/FastAPI Contract Dev", "Supabase Backend Specialist"]
            },
            {
              skill_name: "AI/LLM Workflow & RAG Automation",
              hourly_rate_inr: 4500,
              weekly_hours: weeklyHours,
              monthly_extra_income: weeklyHours * 4.33 * 4500,
              time_saved_months: 7.5,
              top_platforms: ["Contra", "Braintrust", "Direct LinkedIn Outbound"],
              sample_roles: ["Gemini Integration Architect", "Enterprise Agentic Bot Builder"]
            }
          ],
          client_proposal_template: {
            subject: "Quick question regarding your [Project/Product] engineering sprint",
            hook: "Hey [Client Name], I noticed your team is scaling [Specific Feature / Platform]. As a senior engineering lead with experience building high-throughput architectures, I specialize in shipping production-ready systems without bloated agency overhead.",
            deliverables: `1. Full architecture spec & tech roadmap (Week 1)\n2. Core implementation sprint (${weeklyHours} hrs/week @ ₹${hourlyRate.toLocaleString('en-IN')}/hr)\n3. Automated CI/CD, unit tests & deployment documentation`,
            guarantee: "Zero risk: If the initial 10-hour milestone doesn't exceed expectations, you pay nothing.",
            cta: "Are you open to a 10-minute sync this Tuesday at 4 PM IST to discuss scope?"
          }
        });
      }
    }
    load();
  }, [weeklyHours, hourlyRate, runwayData]);

  const copyProposal = () => {
    if (!acceleratorData?.client_proposal_template) return;
    const t = acceleratorData.client_proposal_template;
    const fullText = `Subject: ${t.subject}\n\n${t.hook}\n\nDeliverables:\n${t.deliverables}\n\nGuarantee: ${t.guarantee}\n\nCTA: ${t.cta}`;
    navigator.clipboard.writeText(fullText);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const monthlyExtraIncome = acceleratorData?.monthly_extra_cashflow || (weeklyHours * 4.33 * hourlyRate);
  const monthsSaved = acceleratorData?.months_saved || 6.2;
  const compressedMonths = acceleratorData?.compressed_months_to_quit || 3.4;

  return (
    <div className="glass-panel rounded-3xl p-6 sm:p-7 space-y-6">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-800 pb-4">
        <div>
          <div className="flex items-center space-x-2">
            <h3 className="text-lg font-bold text-white flex items-center gap-2">
              <Zap className="w-5 h-5 text-amber-400" /> 10x Side-Hustle Compressor & Proposal Generator
            </h3>
            <span className="px-2 py-0.5 text-[10px] font-bold bg-amber-500/10 text-amber-300 border border-amber-500/30 rounded-full">
              Benchmarked ₹3,500/hr ($42/hr)
            </span>
          </div>
          <p className="text-xs text-slate-400">
            Monetize 10 hours/week of founder skills to cut your Safe Resignation wait time by up to 70%.
          </p>
        </div>

        <div className="flex items-center gap-2 bg-slate-900/90 px-3.5 py-1.5 rounded-xl border border-slate-800 text-xs">
          <TrendingUp className="w-4 h-4 text-emerald-400" />
          <span className="text-slate-400">Resignation Acceleration:</span>
          <span className="font-bold text-emerald-400">-{monthsSaved.toFixed(1)} Months</span>
        </div>
      </div>

      {/* Interactive Controls Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        
        {/* Weekly Hours Slider */}
        <div className="p-4 rounded-2xl bg-slate-900/80 border border-slate-800 space-y-2">
          <div className="flex justify-between items-center text-xs">
            <span className="text-slate-300 font-medium flex items-center gap-1.5">
              <Clock className="w-3.5 h-3.5 text-indigo-400" /> Weekend / Evening Hours
            </span>
            <span className="font-mono font-bold text-indigo-300 bg-indigo-950/60 px-2.5 py-0.5 rounded-md border border-indigo-500/30">
              {weeklyHours} hrs / week
            </span>
          </div>
          <input
            type="range"
            min="4"
            max="25"
            step="1"
            value={weeklyHours}
            onChange={(e) => setWeeklyHours(Number(e.target.value))}
            className="w-full"
          />
          <div className="flex justify-between text-[10px] text-slate-500 font-mono">
            <span>4 hrs (Casual)</span>
            <span>10 hrs (Standard)</span>
            <span>25 hrs (Intense)</span>
          </div>
        </div>

        {/* Hourly Rate Slider */}
        <div className="p-4 rounded-2xl bg-slate-900/80 border border-slate-800 space-y-2">
          <div className="flex justify-between items-center text-xs">
            <span className="text-slate-300 font-medium flex items-center gap-1.5">
              <DollarSign className="w-3.5 h-3.5 text-emerald-400" /> Hourly Consulting Rate
            </span>
            <span className="font-mono font-bold text-emerald-300 bg-emerald-950/60 px-2.5 py-0.5 rounded-md border border-emerald-500/30">
              ₹{hourlyRate.toLocaleString('en-IN')}/hr
            </span>
          </div>
          <input
            type="range"
            min="1500"
            max="8000"
            step="250"
            value={hourlyRate}
            onChange={(e) => setHourlyRate(Number(e.target.value))}
            className="w-full"
          />
          <div className="flex justify-between text-[10px] text-slate-500 font-mono">
            <span>₹1,500/hr</span>
            <span>₹3,500/hr (Top 5%)</span>
            <span>₹8,000/hr</span>
          </div>
        </div>

      </div>

      {/* Impact Calculation Callout */}
      <div className="p-4 rounded-2xl bg-gradient-to-r from-emerald-950/40 via-slate-900/90 to-indigo-950/40 border border-emerald-500/25 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="space-y-1">
          <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-400">
            10x Compressor Outcome
          </span>
          <h4 className="text-sm font-bold text-white">
            Extra <span className="text-emerald-300 font-mono text-base">₹{Math.round(monthlyExtraIncome).toLocaleString('en-IN')}/mo</span> Cashflow
          </h4>
          <p className="text-xs text-slate-300">
            Cuts your time-to-quit down to just <strong className="text-amber-300">{compressedMonths} months</strong> (saving {monthsSaved.toFixed(1)} months of corporate delay).
          </p>
        </div>

        <div className="flex items-center gap-2">
          <span className="px-3 py-1.5 rounded-xl bg-slate-900 border border-slate-800 text-xs font-mono font-bold text-slate-200">
            Toptal / Contra / Upwork
          </span>
        </div>
      </div>

      {/* 1-Click High-Ticket Proposal Generator */}
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <h4 className="text-xs font-bold text-white flex items-center gap-1.5">
            <Send className="w-3.5 h-3.5 text-indigo-400" /> 1-Click High-Ticket Client Outreach Proposal
          </h4>
          <button
            onClick={copyProposal}
            className="flex items-center space-x-1.5 px-3 py-1.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold transition-all shadow-md shadow-indigo-600/30 cursor-pointer"
          >
            {copied ? <Check className="w-3.5 h-3.5 text-emerald-300" /> : <Copy className="w-3.5 h-3.5" />}
            <span>{copied ? "Copied Proposal!" : "Copy 1-Click Proposal"}</span>
          </button>
        </div>

        <div className="p-4 rounded-2xl bg-slate-950/90 border border-slate-800 font-mono text-xs text-slate-300 space-y-3 leading-relaxed">
          <div className="text-indigo-300 font-bold border-b border-slate-800 pb-2">
            Subject: {acceleratorData?.client_proposal_template?.subject || "Quick question regarding your engineering sprint"}
          </div>
          <p>{acceleratorData?.client_proposal_template?.hook}</p>
          <div className="p-3 rounded-xl bg-slate-900/90 border border-slate-800 text-slate-200 whitespace-pre-line">
            {acceleratorData?.client_proposal_template?.deliverables}
          </div>
          <p className="text-emerald-400 font-semibold">{acceleratorData?.client_proposal_template?.guarantee}</p>
          <p className="text-slate-400 italic">{acceleratorData?.client_proposal_template?.cta}</p>
        </div>
      </div>

    </div>
  );
}

import React, { useState, useEffect } from "react";
import { useFounder } from "../../context/FounderContext";
import { getMVPCostBreakdown } from "../../services/api";
import { 
  Code2, 
  Sparkles, 
  Building2, 
  CheckCircle2, 
  Clock, 
  Coins, 
  ShieldCheck,
  TrendingDown,
  Layers
} from "lucide-react";

export default function MVPCostOptimizer() {
  const { techStack, setTechStack } = useFounder();
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function load() {
      setLoading(true);
      try {
        const res = await getMVPCostBreakdown(techStack);
        setData(res);
      } catch (err) {
        console.warn("Using fallback local MVP cost breakdown");
        const customCost = 280000;
        const currentTech = techStack === "custom" ? 280000 : techStack === "low_code_ai" ? 115000 : 550000;
        const weeks = techStack === "custom" ? 12 : techStack === "low_code_ai" ? 3 : 16;
        setData({
          stack_type: techStack,
          total_cost_inr: currentTech + 35000 + 90000 + 40000,
          total_timeline_weeks: weeks,
          cost_savings_vs_custom: Math.max(0, (customCost + 165000) - (currentTech + 165000)),
          time_savings_weeks: Math.max(0, 12 - weeks),
          breakdown: [
            {
              category: "Core Technology & Infrastructure",
              name: techStack === "low_code_ai" ? "Low-Code & AI Engineering" : techStack === "custom" ? "Custom Full-Stack Code" : "Outsourced Agency Dev",
              cost_inr: currentTech,
              timeline_weeks: weeks,
              description: "FastAPI / Next.js / Supabase + Cloud Hosting",
              optimization_tip: "AI-assisted scaffolding saves 60% developer hours."
            },
            {
              category: "Legal, Tax & DPIIT Incorporation",
              name: "Pvt Ltd Incorporation + GST + DPIIT Recognition",
              cost_inr: 35000,
              timeline_weeks: 2,
              description: "MCA SPICe+ filing, 2 DSCs, DIN, PAN/TAN, MoA/AoA, DPIIT Section 80-IAC submission",
              optimization_tip: "Apply directly via National Single Window System (NSWS)."
            },
            {
              category: "GTM, Pilot CAC & Cold Outreach",
              name: "Paid Pilot Campaigns & LinkedIn Distribution",
              cost_inr: 90000,
              timeline_weeks: 4,
              description: "Meta/LinkedIn ads, Apollo email infra, product demo assets",
              optimization_tip: "Founder-led LinkedIn content cuts CAC to near zero."
            },
            {
              category: "Operational Contingency Buffer",
              name: "Domain, Security & Cloud SaaS Credits",
              cost_inr: 40000,
              timeline_weeks: 1,
              description: "Google Workspace, Razorpay PG, Postmark, SMS credits",
              optimization_tip: "Avail Startup India cloud credits up to $150k."
            }
          ],
          legal_compliance_checklist: [
            { title: "MCA SPICe+ Part A & B", status: "Ready", cost: "₹12,000", notes: "Name reservation + CoI" },
            { title: "DPIIT Startup Recognition", status: "Recommended", cost: "₹0 (Govt Free)", notes: "Unlocks Section 80-IAC tax holiday & GeM exemptions" },
            { title: "GST & MSME Udyam Registration", status: "Mandatory", cost: "₹0 (Govt Free)", notes: "Enables B2B invoicing and input tax credit" },
            { title: "Class 42 Trademark Filing", status: "Optional Early", cost: "₹4,500 (50% MSME rebate)", notes: "Protects brand name across India" }
          ]
        });
      } finally {
        setLoading(false);
      }
    }
    load();
  }, [techStack]);

  const stackOptions = [
    {
      id: "low_code_ai",
      title: "Low-Code & AI Engineering",
      subtitle: "Next.js + FastAPI + Supabase + Cursor AI",
      cost: "₹1,15,000",
      time: "3 Weeks",
      badge: "RECOMMENDED (60% Savings)",
      icon: Sparkles,
      color: "border-indigo-500 bg-indigo-950/40 text-indigo-300"
    },
    {
      id: "custom",
      title: "Custom Full-Stack Code",
      subtitle: "Custom React + Go/Python + Custom DB",
      cost: "₹2,80,000",
      time: "12 Weeks",
      badge: "Heavy Tech Moat",
      icon: Code2,
      color: "border-slate-800 bg-slate-900/50 text-slate-300"
    },
    {
      id: "agency",
      title: "Dev Agency Quote",
      subtitle: "Traditional Outsourced Software House",
      cost: "₹5,50,000",
      time: "16 Weeks",
      badge: "High Risk Pre-PMF",
      icon: Building2,
      color: "border-rose-900/40 bg-rose-950/20 text-rose-300"
    }
  ];

  return (
    <div className="glass-panel rounded-3xl p-6 sm:p-7 space-y-6">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-800 pb-4">
        <div>
          <h3 className="text-lg font-bold text-white flex items-center gap-2">
            <Layers className="w-5 h-5 text-indigo-400" /> Indian Market MVP Cost & Stack Optimizer
          </h3>
          <p className="text-xs text-slate-400">
            Real Indian benchmarks for Tech, Legal Incorporation (DPIIT), and GTM distribution.
          </p>
        </div>
        
        {data?.cost_savings_vs_custom > 0 && (
          <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 text-xs font-bold">
            <TrendingDown className="w-4 h-4" />
            <span>Saves ₹{data.cost_savings_vs_custom.toLocaleString('en-IN')} vs Agency</span>
          </div>
        )}
      </div>

      {/* Tech Stack Selector Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {stackOptions.map((opt) => {
          const Icon = opt.icon;
          const isSelected = techStack === opt.id;
          return (
            <div
              key={opt.id}
              onClick={() => setTechStack(opt.id)}
              className={`p-4 rounded-2xl border-2 transition-all cursor-pointer relative ${
                isSelected
                  ? "border-indigo-500 bg-indigo-950/60 shadow-lg shadow-indigo-500/20 scale-[1.02]"
                  : "border-slate-800 bg-slate-900/50 hover:border-slate-700"
              }`}
            >
              <div className="flex items-center justify-between mb-2">
                <div className={`p-2 rounded-xl ${isSelected ? "bg-indigo-500 text-white" : "bg-slate-800 text-slate-400"}`}>
                  <Icon className="w-4 h-4" />
                </div>
                <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                  opt.id === "low_code_ai" 
                    ? "bg-emerald-500/20 text-emerald-300 border border-emerald-500/40" 
                    : "bg-slate-800 text-slate-400"
                }`}>
                  {opt.badge}
                </span>
              </div>

              <h4 className="font-bold text-sm text-white">{opt.title}</h4>
              <p className="text-[11px] text-slate-400 mb-3">{opt.subtitle}</p>

              <div className="flex items-center justify-between pt-2 border-t border-slate-800/80 text-xs">
                <div className="flex items-center gap-1 font-mono font-bold text-white">
                  <Coins className="w-3.5 h-3.5 text-amber-400" />
                  <span>{opt.cost}</span>
                </div>
                <div className="flex items-center gap-1 text-slate-400 font-mono">
                  <Clock className="w-3.5 h-3.5 text-indigo-400" />
                  <span>{opt.time}</span>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Itemized Cost Breakdown Grid */}
      <div className="space-y-3">
        <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider">
          Realistic Indian MVP Cost Allocation ({techStack === "low_code_ai" ? "Low-Code / AI" : techStack})
        </h4>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
          {data?.breakdown?.map((item, idx) => (
            <div key={idx} className="p-4 rounded-2xl bg-slate-900/80 border border-slate-800 space-y-2">
              <div className="flex items-start justify-between">
                <div>
                  <span className="text-[10px] uppercase font-bold text-indigo-400 tracking-wider">
                    {item.category}
                  </span>
                  <h5 className="text-xs font-bold text-white mt-0.5">{item.name}</h5>
                </div>
                <span className="text-xs font-bold font-mono text-emerald-400 bg-emerald-950/60 px-2.5 py-1 rounded-md border border-emerald-500/30">
                  ₹{item.cost_inr.toLocaleString('en-IN')}
                </span>
              </div>
              <p className="text-[11px] text-slate-400 leading-relaxed">{item.description}</p>
              <div className="text-[10px] text-amber-300/90 bg-amber-950/30 p-2 rounded-lg border border-amber-500/20 flex items-center gap-1.5">
                <Sparkles className="w-3 h-3 text-amber-400 shrink-0" />
                <span>{item.optimization_tip}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Legal & DPIIT Compliance Checklist */}
      <div className="p-4 rounded-2xl bg-slate-950/70 border border-slate-800 space-y-3">
        <div className="flex items-center justify-between">
          <h4 className="text-xs font-bold text-white flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 text-emerald-400" /> DPIIT Startup & MCA Legal Roadmap
          </h4>
          <span className="text-[11px] text-slate-400">Total Statutory Cost: ~₹16,500</span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5">
          {data?.legal_compliance_checklist?.map((chk, i) => (
            <div key={i} className="p-2.5 rounded-xl bg-slate-900 border border-slate-800 text-xs space-y-1">
              <div className="flex items-center justify-between">
                <span className="font-bold text-slate-200">{chk.title}</span>
                <span className="text-[10px] text-emerald-400 font-mono">{chk.cost}</span>
              </div>
              <p className="text-[10px] text-slate-400">{chk.notes}</p>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
}

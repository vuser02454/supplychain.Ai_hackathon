import React, { useState, useEffect } from "react";
import { useFounder } from "../../context/FounderContext";
import { draftSISFSGrant } from "../../services/api";
import { 
  FileCheck, 
  Copy, 
  Check, 
  Download, 
  Sparkles, 
  ShieldCheck, 
  Coins,
  ChevronDown,
  ChevronUp
} from "lucide-react";

export default function SISFSGrantGenerator() {
  const { founderName, startupIdea, industry } = useFounder();
  const [data, setData] = useState(null);
  const [copied, setCopied] = useState(false);
  const [expandedSection, setExpandedSection] = useState("q1_novelty");

  useEffect(() => {
    async function load() {
      try {
        const res = await draftSISFSGrant({
          startup_name: "VentureX",
          founder_name: founderName || "Aarav Sharma",
          industry: industry || "B2B SaaS / AI",
          problem_statement: "Indian MSMEs face severe operational bottlenecks in manual compliance, accounting errors, and delayed payments.",
          proposed_solution: `${startupIdea} — natively integrated with Indian public digital rails (ONDC, GeM, DPIIT).`,
          target_market: "Indian MSMEs (63 Million enterprises)",
          grant_type: "Prototype Validation (Up to ₹20 Lakhs)"
        });
        setData(res);
      } catch (err) {
        console.warn("Using fallback local SISFS grant draft");
      }
    }
    load();
  }, [founderName, startupIdea, industry]);

  const copyFullMarkdown = () => {
    if (!data?.export_markdown) return;
    navigator.clipboard.writeText(data.export_markdown);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const questionKeys = [
    { key: "q1_novelty", label: "1. Novelty & Innovation Aspect" },
    { key: "q2_market_need", label: "2. Indian Socio-Economic Impact & TAM" },
    { key: "q3_tech_solution", label: "3. Technical Architecture & Proprietary USP" },
    { key: "q4_trl_stage", label: "4. Current Stage of Development (TRL Level)" },
    { key: "q5_business_model", label: "5. Business Model & Monetization Strategy" },
    { key: "q6_grant_utilization", label: "6. Detailed ₹20,00,000 Milestone Fund Utilization" },
    { key: "q7_team_competence", label: "7. Team Capability & Execution Track Record" }
  ];

  return (
    <div className="glass-panel rounded-3xl p-6 sm:p-7 space-y-6">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-800 pb-4">
        <div>
          <div className="flex items-center space-x-2">
            <h3 className="text-lg font-bold text-white flex items-center gap-2">
              <FileCheck className="w-5 h-5 text-emerald-400" /> 1-Click SISFS ₹20L–₹50L Grant Application Generator
            </h3>
            <span className="px-2 py-0.5 text-[10px] font-bold bg-emerald-500/10 text-emerald-300 border border-emerald-500/30 rounded-full">
              Non-Dilutive Capital
            </span>
          </div>
          <p className="text-xs text-slate-400">
            Auto-fills the official 7-question application for the Startup India Seed Fund Scheme and NIDHI-PRAYAS.
          </p>
        </div>

        <button
          onClick={copyFullMarkdown}
          className="flex items-center space-x-1.5 px-4 py-2 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white text-xs font-bold shadow-lg shadow-emerald-600/30 transition-all cursor-pointer"
        >
          {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
          <span>{copied ? "Copied Full Application!" : "Copy 7-Question Markdown"}</span>
        </button>
      </div>

      {/* Grant Schemes Summary Callout */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="p-4 rounded-2xl bg-slate-900/90 border border-slate-800 space-y-1">
          <span className="text-[10px] font-mono font-bold text-emerald-400 uppercase">SISFS Prototype Grant</span>
          <div className="text-lg font-black text-white">Up to ₹20,00,000</div>
          <p className="text-[11px] text-slate-400">100% Non-dilutive grant for proof-of-concept & prototype validation.</p>
        </div>

        <div className="p-4 rounded-2xl bg-slate-900/90 border border-slate-800 space-y-1">
          <span className="text-[10px] font-mono font-bold text-indigo-400 uppercase">SISFS Scale Commercialization</span>
          <div className="text-lg font-black text-white">Up to ₹50,00,000</div>
          <p className="text-[11px] text-slate-400">Convertible debentures / debt for market launch and trials.</p>
        </div>

        <div className="p-4 rounded-2xl bg-slate-900/90 border border-slate-800 space-y-1">
          <span className="text-[10px] font-mono font-bold text-amber-400 uppercase">NIDHI-PRAYAS (DST)</span>
          <div className="text-lg font-black text-white">Up to ₹10,00,000</div>
          <p className="text-[11px] text-slate-400">Hardware & deeptech innovator prototyping grant across Indian incubators.</p>
        </div>
      </div>

      {/* Accordion List of 7 Official Answers */}
      <div className="space-y-2.5">
        <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider">
          Official DPIIT Incubator Application Draft
        </h4>

        {data?.official_7_answers && questionKeys.map((q) => {
          const isExpanded = expandedSection === q.key;
          const content = data.official_7_answers[q.key] || "";
          return (
            <div
              key={q.key}
              className="rounded-2xl bg-slate-900/80 border border-slate-800 overflow-hidden transition-all"
            >
              <button
                onClick={() => setExpandedSection(isExpanded ? "" : q.key)}
                className="w-full p-4 flex items-center justify-between text-left text-xs font-bold text-white hover:bg-slate-800/50 cursor-pointer"
              >
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-emerald-400" />
                  <span>{q.label}</span>
                </div>
                {isExpanded ? <ChevronUp className="w-4 h-4 text-slate-400" /> : <ChevronDown className="w-4 h-4 text-slate-400" />}
              </button>

              {isExpanded && (
                <div className="p-4 pt-0 border-t border-slate-800/60 font-mono text-xs text-slate-300 whitespace-pre-line leading-relaxed bg-slate-950/60">
                  {content}
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Evaluation Scorecard Grid */}
      <div className="p-4 rounded-2xl bg-slate-950/70 border border-slate-800 space-y-3">
        <h4 className="text-xs font-bold text-white flex items-center gap-2">
          <ShieldCheck className="w-4 h-4 text-emerald-400" /> Official Incubator Evaluation Criteria Scorecard
        </h4>
        <div className="grid grid-cols-1 sm:grid-cols-5 gap-2 text-xs">
          {data?.evaluation_criteria_scorecard?.map((c, i) => (
            <div key={i} className="p-2.5 rounded-xl bg-slate-900 border border-slate-800 space-y-1">
              <span className="text-[10px] text-slate-400 font-medium">{c.criteria}</span>
              <div className="flex justify-between items-baseline pt-1">
                <span className="text-[10px] font-mono text-slate-500">{c.weight}</span>
                <span className="text-xs font-mono font-bold text-emerald-400">{c.score}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
}

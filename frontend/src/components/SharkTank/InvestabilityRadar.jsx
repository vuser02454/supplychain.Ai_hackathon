import React from "react";
import { 
  Award, 
  AlertTriangle, 
  HelpCircle, 
  TrendingUp, 
  ShieldAlert, 
  CheckCircle2, 
  XCircle 
} from "lucide-react";

export default function InvestabilityRadar({ result }) {
  if (!result) return null;

  const score = result.investability_score || 75;
  const verdict = result.deal_verdict || "CONDITIONAL OFFER";
  const breakdown = result.score_breakdown || {
    unit_economics: 22,
    market_size: 19,
    tech_moat: 18,
    founder_runway: 16
  };

  const verdictStyles = {
    INVESTED: {
      bg: "bg-emerald-500/20 border-emerald-500/50 text-emerald-300",
      icon: CheckCircle2,
      label: "DEAL SEALED: 🦈 INVESTED!"
    },
    "CONDITIONAL OFFER": {
      bg: "bg-amber-500/20 border-amber-500/50 text-amber-300",
      icon: TrendingUp,
      label: "CONDITIONAL OFFER: 🤝 PILOT REQUIRED"
    },
    "I AM OUT": {
      bg: "bg-rose-500/20 border-rose-500/50 text-rose-300",
      icon: XCircle,
      label: "REJECTED: ❌ I AM OUT"
    }
  };

  const currentVerdict = verdictStyles[verdict] || verdictStyles["CONDITIONAL OFFER"];
  const VerdictIcon = currentVerdict.icon;

  return (
    <div className="space-y-5">
      
      {/* Top Score Banner */}
      <div className="p-5 rounded-3xl bg-slate-900/90 border border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center space-x-4">
          <div className="w-16 h-16 rounded-2xl bg-slate-950 border-2 border-indigo-500 flex flex-col items-center justify-center shadow-lg shadow-indigo-500/20">
            <span className="text-2xl font-black text-white">{score}</span>
            <span className="text-[9px] text-slate-400 uppercase font-bold">/ 100</span>
          </div>
          <div>
            <span className="text-[10px] uppercase font-bold text-slate-400 tracking-wider">
              Shark Investability Score
            </span>
            <div className={`mt-1 inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-black border ${currentVerdict.bg}`}>
              <VerdictIcon className="w-3.5 h-3.5" />
              <span>{currentVerdict.label}</span>
            </div>
          </div>
        </div>

        {/* 4 Score Breakdown Bars */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 w-full sm:w-auto text-xs">
          <div className="p-2.5 rounded-xl bg-slate-950 border border-slate-800 text-center">
            <span className="text-[10px] text-slate-400 block">Unit Economics</span>
            <span className="font-mono font-bold text-emerald-400">{breakdown.unit_economics || 22}/25</span>
          </div>
          <div className="p-2.5 rounded-xl bg-slate-950 border border-slate-800 text-center">
            <span className="text-[10px] text-slate-400 block">Market Size</span>
            <span className="font-mono font-bold text-indigo-400">{breakdown.market_size || 19}/25</span>
          </div>
          <div className="p-2.5 rounded-xl bg-slate-950 border border-slate-800 text-center">
            <span className="text-[10px] text-slate-400 block">Tech Moat</span>
            <span className="font-mono font-bold text-purple-400">{breakdown.tech_moat || 18}/25</span>
          </div>
          <div className="p-2.5 rounded-xl bg-slate-950 border border-slate-800 text-center">
            <span className="text-[10px] text-slate-400 block">Runway Safety</span>
            <span className="font-mono font-bold text-amber-400">{breakdown.founder_runway || 16}/25</span>
          </div>
        </div>
      </div>

      {/* Grid: Red Flags + 3 Tough Counter Questions */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        
        {/* Critical Red Flags */}
        <div className="p-5 rounded-3xl bg-slate-900/80 border border-rose-900/30 space-y-3">
          <h4 className="text-xs font-bold text-rose-300 uppercase tracking-wider flex items-center gap-2">
            <ShieldAlert className="w-4 h-4 text-rose-400" /> Investor Red Flags
          </h4>
          <div className="space-y-2 text-xs">
            {result.red_flags?.map((flag, idx) => (
              <div key={idx} className="p-3 rounded-xl bg-rose-950/20 border border-rose-900/40 text-slate-200 flex items-start gap-2.5">
                <span className="text-rose-400 font-bold">•</span>
                <span className="leading-relaxed">{flag}</span>
              </div>
            ))}
          </div>
        </div>

        {/* 3 Tough Counter-Questions */}
        <div className="p-5 rounded-3xl bg-slate-900/80 border border-indigo-900/30 space-y-3">
          <h4 className="text-xs font-bold text-indigo-300 uppercase tracking-wider flex items-center gap-2">
            <HelpCircle className="w-4 h-4 text-indigo-400" /> 3 Critical Shark Counter-Questions
          </h4>
          <div className="space-y-2.5 text-xs">
            {result.counter_questions?.map((q, idx) => (
              <div key={idx} className="p-3 rounded-xl bg-slate-950/80 border border-slate-800 space-y-1">
                <p className="font-bold text-white leading-snug">Q{idx + 1}: {q.question}</p>
                <p className="text-[11px] text-indigo-300/80 italic">Why Shark asks: {q.why_shark_asks}</p>
              </div>
            ))}
          </div>
        </div>

      </div>

    </div>
  );
}

import React from "react";
import { Sparkles, Check, Flame } from "lucide-react";

export const SHARKS = [
  {
    id: "hawk",
    name: "The Unit-Economics Hawk",
    title: "FinTech Titan (Ashneer Style)",
    avatar: "🦅",
    tagline: "Dhandha dikhao! Show me positive unit economics, 65%+ gross margins, and zero cash-burn fairy tales.",
    catchphrase: "Yeh sab doglapan hai agar cashflow negative hai!",
    color: "from-rose-500/20 to-amber-500/20 border-rose-500/40 text-rose-300",
    activeBorder: "border-rose-500 shadow-rose-500/25",
    focus: ["65%+ Gross Margins", "CAC Payback < 6 Mo", "₹100 Cr EBITDA Path", "No BS Metrics"]
  },
  {
    id: "brand_king",
    name: "The D2C Brand King",
    title: "Lifestyle & Audio Mogul (Aman Style)",
    avatar: "🕶️",
    tagline: "Branding kahan hai? Packaging kya hai? Blinkit aur Zepto pe repeat order kaise aayega?",
    catchphrase: "Hum bhi bana lenge agar brand mein dum nahi hai!",
    color: "from-amber-500/20 to-orange-500/20 border-amber-500/40 text-amber-300",
    activeBorder: "border-amber-500 shadow-amber-500/25",
    focus: ["10-Min Shelf Velocity", "Viral Packaging Hook", "Repeat Purchase > 35%", "Micro-Influencers"]
  },
  {
    id: "deeptech_scaler",
    name: "The DeepTech Scaler",
    title: "Omnichannel Tech Pioneer (Peyush Style)",
    avatar: "🔬",
    tagline: "Where is the proprietary algorithmic moat? Can this scale to ₹1,000 Crores across 100 Indian cities?",
    catchphrase: "Scale bina solid technology foundation ke nahi banta.",
    color: "from-indigo-500/20 to-cyan-500/20 border-indigo-500/40 text-indigo-300",
    activeBorder: "border-indigo-500 shadow-indigo-500/25",
    focus: ["Proprietary AI Moat", "Omnichannel Scaling", "IndiaAI Compute Efficiency", "₹1000 Cr Scale"]
  },
  {
    id: "bootstrapper",
    name: "The Frugal Bootstrapper",
    title: "Zero-Dilution Titan (Kamath Style)",
    avatar: "🛡️",
    tagline: "Why give away 20% equity to VCs? Build with organic customer cashflow, zero debt, and stay 100% owner.",
    catchphrase: "Profitable dhandha is the ultimate freedom.",
    color: "from-emerald-500/20 to-teal-500/20 border-emerald-500/40 text-emerald-300",
    activeBorder: "border-emerald-500 shadow-emerald-500/25",
    focus: ["Zero Equity Dilution", "Day-1 Customer Revenue", "Lean Cloud Stack", "100% Founder Control"]
  }
];

export default function SharkSelector({ selectedShark, onSelectShark }) {
  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-base font-bold text-white flex items-center gap-2">
            <Flame className="w-5 h-5 text-amber-400" /> Select Investor Personality & Ideology
          </h3>
          <p className="text-xs text-slate-400">
            Each shark evaluates your pitch with a distinct investment thesis and custom AI voice synthesis.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
        {SHARKS.map((s) => {
          const isSelected = selectedShark === s.id;
          return (
            <div
              key={s.id}
              onClick={() => onSelectShark(s.id)}
              className={`p-4 rounded-2xl border-2 transition-all cursor-pointer relative flex flex-col justify-between ${
                isSelected
                  ? `bg-slate-900 ${s.activeBorder} shadow-lg scale-[1.02]`
                  : "bg-slate-900/50 border-slate-800 hover:border-slate-700"
              }`}
            >
              {isSelected && (
                <div className="absolute top-3 right-3 w-5 h-5 rounded-full bg-indigo-500 text-white flex items-center justify-center shadow">
                  <Check className="w-3 h-3 stroke-[3]" />
                </div>
              )}

              <div>
                <div className="text-3xl mb-2">{s.avatar}</div>
                <h4 className="text-sm font-bold text-white tracking-tight">{s.name}</h4>
                <p className="text-[11px] text-slate-400 font-medium mb-2">{s.title}</p>
                <p className="text-[11px] text-slate-300/90 italic leading-relaxed mb-3">"{s.tagline}"</p>
              </div>

              <div className="pt-2.5 border-t border-slate-800/80 space-y-1.5">
                <span className="text-[9px] uppercase font-bold text-slate-500 tracking-wider">Evaluation Focus</span>
                <div className="flex flex-wrap gap-1">
                  {s.focus.map((f, i) => (
                    <span key={i} className="text-[9px] bg-slate-950 px-2 py-0.5 rounded text-slate-300 border border-slate-800">
                      {f}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

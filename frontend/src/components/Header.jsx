import React from "react";
import { useFounder } from "../context/FounderContext";
import { 
  Rocket, 
  TrendingUp, 
  Flame, 
  Bot, 
  Users, 
  Wallet, 
  Calendar, 
  Sparkles,
  ShieldCheck
} from "lucide-react";

export default function Header() {
  const { 
    activeTab, 
    setActiveTab, 
    monthlySalary, 
    liquidSavings, 
    runwayData 
  } = useFounder();

  const tabs = [
    { id: "launchpad", label: "The Launchpad", icon: Rocket, badge: "Time-to-Quit" },
    { id: "scaling", label: "Scaling Engine", icon: TrendingUp, badge: "ONDC & GeM" },
    { id: "sharktank", label: "AI Shark Tank", icon: Flame, badge: "Voice Pitch" },
    { id: "venturebot", label: "VentureBot", icon: Bot, badge: "Co-Founder" },
    { id: "innercircle", label: "Inner Circle", icon: Users, badge: "Blueprint & Mentors" },
  ];

  const runwayMonths = runwayData?.months_to_quit !== undefined ? runwayData.months_to_quit : 7.8;
  const safeDate = runwayData?.safe_resignation_date || "November 2026";
  const safetyScore = runwayData?.safety_index_score || 72;

  return (
    <header className="sticky top-0 z-50 bg-[#080c14]/90 backdrop-blur-xl border-b border-slate-800/80 shadow-2xl">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Top Tier: Brand & Persistent Founder Context Pill */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between py-3.5 gap-3">
          
          {/* Logo & Title */}
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-indigo-500 via-purple-500 to-emerald-400 p-[1.5px] flex items-center justify-center shadow-lg shadow-indigo-500/25 animate-subtle-pulse">
              <div className="w-full h-full bg-[#0b0f19] rounded-[10px] flex items-center justify-center">
                <Rocket className="w-5 h-5 text-indigo-400" />
              </div>
            </div>
            <div>
              <div className="flex items-center space-x-2">
                <span className="font-extrabold text-xl tracking-tight bg-gradient-to-r from-white via-slate-200 to-indigo-300 bg-clip-text text-transparent">
                  VENTURE
                </span>
                <span className="px-2 py-0.5 text-[10px] font-semibold tracking-wide uppercase bg-emerald-500/10 text-emerald-400 border border-emerald-500/30 rounded-full flex items-center gap-1">
                  <Sparkles className="w-2.5 h-2.5" /> India Edition
                </span>
              </div>
              <p className="text-[11px] text-slate-400">
                AI Startup Architect & Safe Resignation Engine
              </p>
            </div>
          </div>

          {/* Persistent Live Founder Context Pill */}
          <div className="flex items-center flex-wrap gap-2 sm:gap-3 bg-slate-900/90 border border-slate-800 rounded-2xl px-3.5 py-1.5 shadow-inner">
            <div className="flex items-center space-x-1.5 text-xs text-slate-300 pr-2 border-r border-slate-800">
              <Wallet className="w-3.5 h-3.5 text-indigo-400" />
              <span className="text-slate-400">Salary:</span>
              <span className="font-semibold text-white">₹{(monthlySalary / 100000).toFixed(1)}L/mo</span>
            </div>

            <div className="flex items-center space-x-1.5 text-xs text-slate-300 pr-2 border-r border-slate-800">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
              <span className="text-slate-400">Liquid:</span>
              <span className="font-semibold text-emerald-400">₹{(liquidSavings / 100000).toFixed(1)}L</span>
            </div>

            <div className="flex items-center space-x-1.5 text-xs text-slate-300 pr-2 border-r border-slate-800">
              <Calendar className="w-3.5 h-3.5 text-amber-400" />
              <span className="text-slate-400">Safe Exit:</span>
              <span className="font-semibold text-amber-300">{safeDate}</span>
              <span className="text-[10px] text-slate-400">({runwayMonths} mo)</span>
            </div>

            <div className="flex items-center space-x-1.5 text-xs">
              <span className="text-slate-400">Safety:</span>
              <span className={`px-2 py-0.5 text-[11px] font-bold rounded-md ${
                safetyScore >= 75 
                  ? "bg-emerald-500/20 text-emerald-300 border border-emerald-500/40" 
                  : safetyScore >= 45 
                  ? "bg-amber-500/20 text-amber-300 border border-amber-500/40" 
                  : "bg-rose-500/20 text-rose-300 border border-rose-500/40"
              }`}>
                {safetyScore}%
              </span>
            </div>
          </div>
        </div>

        {/* Bottom Tier: Navigation Modules Tab Bar */}
        <nav className="flex space-x-1 overflow-x-auto pb-2 pt-1 no-scrollbar border-t border-slate-800/40">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center space-x-2 px-3.5 py-2 rounded-xl text-xs sm:text-sm font-medium transition-all duration-200 whitespace-nowrap cursor-pointer ${
                  isActive
                    ? "bg-gradient-to-r from-indigo-600/90 to-indigo-800/90 text-white shadow-lg shadow-indigo-600/30 border border-indigo-400/30"
                    : "text-slate-400 hover:text-slate-200 hover:bg-slate-800/50"
                }`}
              >
                <Icon className={`w-4 h-4 ${isActive ? "text-white" : "text-slate-400"}`} />
                <span>{tab.label}</span>
                {tab.badge && (
                  <span className={`text-[10px] px-1.5 py-0.5 rounded-full font-semibold ${
                    isActive ? "bg-white/20 text-white" : "bg-slate-800 text-slate-400"
                  }`}>
                    {tab.badge}
                  </span>
                )}
              </button>
            );
          })}
        </nav>

      </div>
    </header>
  );
}

import React from "react";
import { useFounder } from "../../context/FounderContext";
import { 
  Clock, 
  Calendar, 
  ShieldCheck, 
  TrendingUp, 
  Zap, 
  ArrowRight,
  AlertTriangle,
  CheckCircle2,
  DollarSign
} from "lucide-react";

export default function RunwayCalculator() {
  const {
    monthlySalary,
    setMonthlySalary,
    monthlyExpenses,
    setMonthlyExpenses,
    liquidSavings,
    setLiquidSavings,
    bufferMonths,
    setBufferMonths,
    runwayData,
    isLoadingRunway,
    setActiveTab
  } = useFounder();

  const monthlySavingsRate = Math.max(0, monthlySalary - monthlyExpenses);
  const countdownDays = runwayData?.freedom_countdown_days || 0;
  const countdownHours = runwayData?.freedom_countdown_hours || 0;
  const countdownMins = runwayData?.freedom_countdown_minutes || 0;
  const safeDate = runwayData?.safe_resignation_date || "Calculating...";
  const safetyScore = runwayData?.safety_index_score || 72;
  const safetyTier = runwayData?.safety_tier || "Moderate Buffer";
  const capitalDeficit = runwayData?.capital_deficit || 0;
  const totalCapitalNeeded = runwayData?.total_capital_needed || 820000;

  return (
    <div className="space-y-6">
      
      {/* Top Hero: Freedom Countdown Clock Banner */}
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-indigo-950/80 via-slate-900/90 to-purple-950/80 border border-indigo-500/30 p-6 md:p-8 shadow-2xl">
        <div className="absolute -right-16 -top-16 w-64 h-64 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -left-16 -bottom-16 w-64 h-64 bg-purple-500/10 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10 flex flex-col lg:flex-row items-center justify-between gap-6">
          
          {/* Left: Metric Summary */}
          <div className="space-y-2 text-center lg:text-left">
            <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-indigo-500/20 border border-indigo-500/40 text-indigo-300 text-xs font-semibold">
              <Clock className="w-3.5 h-3.5 text-indigo-400" />
              <span>TIME-TO-QUIT FREEDOM COUNTDOWN</span>
            </div>
            
            <h2 className="text-2xl md:text-4xl font-extrabold text-white tracking-tight">
              Safe Resignation Date: <span className="text-gradient-cyan">{safeDate}</span>
            </h2>
            
            <p className="text-sm text-slate-300 max-w-xl">
              {capitalDeficit === 0 ? (
                <span className="text-emerald-400 font-semibold flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4" /> You have achieved full financial runway safety! You can resign safely today.
                </span>
              ) : (
                <span>
                  At your current savings surplus of <strong className="text-white">₹{monthlySavingsRate.toLocaleString('en-IN')}/mo</strong>, you need <strong className="text-amber-300">₹{capitalDeficit.toLocaleString('en-IN')}</strong> more to reach a safe {bufferMonths}-month survival buffer.
                </span>
              )}
            </p>
          </div>

          {/* Right: Digital Freedom Clock Grid */}
          <div className="grid grid-cols-4 gap-2 sm:gap-3 bg-slate-950/80 p-3 sm:p-4 rounded-2xl border border-slate-800 shadow-inner">
            <div className="flex flex-col items-center justify-center p-2.5 sm:p-3.5 bg-slate-900/90 rounded-xl border border-slate-800/80 min-w-[65px] sm:min-w-[80px]">
              <span className="text-xl sm:text-3xl font-black text-white font-mono">
                {countdownDays}
              </span>
              <span className="text-[10px] sm:text-xs font-medium text-slate-400 uppercase tracking-wider">
                Days
              </span>
            </div>

            <div className="flex flex-col items-center justify-center p-2.5 sm:p-3.5 bg-slate-900/90 rounded-xl border border-slate-800/80 min-w-[65px] sm:min-w-[80px]">
              <span className="text-xl sm:text-3xl font-black text-indigo-400 font-mono">
                {countdownHours % 24}
              </span>
              <span className="text-[10px] sm:text-xs font-medium text-slate-400 uppercase tracking-wider">
                Hours
              </span>
            </div>

            <div className="flex flex-col items-center justify-center p-2.5 sm:p-3.5 bg-slate-900/90 rounded-xl border border-slate-800/80 min-w-[65px] sm:min-w-[80px]">
              <span className="text-xl sm:text-3xl font-black text-purple-400 font-mono">
                {countdownMins % 60}
              </span>
              <span className="text-[10px] sm:text-xs font-medium text-slate-400 uppercase tracking-wider">
                Mins
              </span>
            </div>

            <div className="flex flex-col items-center justify-center p-2.5 sm:p-3.5 bg-slate-900/90 rounded-xl border border-slate-800/80 min-w-[65px] sm:min-w-[80px]">
              <span className="text-xl sm:text-3xl font-black text-emerald-400 font-mono">
                {runwayData?.months_to_quit || 0}
              </span>
              <span className="text-[10px] sm:text-xs font-medium text-slate-400 uppercase tracking-wider">
                Months
              </span>
            </div>
          </div>

        </div>
      </div>

      {/* Main Grid: Interactive Financial Sliders + Safety Radar */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Left Column (8 cols): Interactive Sliders */}
        <div className="lg:col-span-8 space-y-5">
          <div className="glass-panel rounded-3xl p-6 sm:p-7 space-y-6">
            
            <div className="flex items-center justify-between border-b border-slate-800 pb-4">
              <div>
                <h3 className="text-lg font-bold text-white flex items-center gap-2">
                  <DollarSign className="w-5 h-5 text-indigo-400" /> Financial Runway Modeler
                </h3>
                <p className="text-xs text-slate-400">
                  Real-time mathematical simulation based on Indian living costs and salary surplus.
                </p>
              </div>
              <span className="text-xs text-slate-500 font-mono">
                INR (₹) / Month
              </span>
            </div>

            {/* Slider 1: Monthly Salary */}
            <div className="space-y-2">
              <div className="flex justify-between items-center text-sm">
                <label className="text-slate-300 font-medium flex items-center gap-2">
                  <span>Current Monthly Salary</span>
                  <span className="text-[11px] text-slate-500">(In-Hand Take Home)</span>
                </label>
                <div className="flex items-center space-x-1 font-mono font-bold text-indigo-300 bg-indigo-950/60 px-3 py-1 rounded-lg border border-indigo-500/30">
                  <span>₹</span>
                  <span>{Number(monthlySalary).toLocaleString('en-IN')}</span>
                </div>
              </div>
              <input
                type="range"
                min="50000"
                max="500000"
                step="5000"
                value={monthlySalary}
                onChange={(e) => setMonthlySalary(Number(e.target.value))}
                className="w-full"
              />
              <div className="flex justify-between text-[11px] text-slate-500 font-mono">
                <span>₹50,000</span>
                <span>₹1,50,000 (Target)</span>
                <span>₹5,00,000</span>
              </div>
            </div>

            {/* Slider 2: Monthly Living Expenses */}
            <div className="space-y-2">
              <div className="flex justify-between items-center text-sm">
                <label className="text-slate-300 font-medium flex items-center gap-2">
                  <span>Monthly Living Expenses (Burn Rate)</span>
                  <span className="text-[11px] text-slate-500">(Rent, EMI, Food, Bills)</span>
                </label>
                <div className="flex items-center space-x-1 font-mono font-bold text-rose-300 bg-rose-950/60 px-3 py-1 rounded-lg border border-rose-500/30">
                  <span>₹</span>
                  <span>{Number(monthlyExpenses).toLocaleString('en-IN')}</span>
                </div>
              </div>
              <input
                type="range"
                min="20000"
                max="200000"
                step="2500"
                value={monthlyExpenses}
                onChange={(e) => setMonthlyExpenses(Number(e.target.value))}
                className="w-full"
              />
              <div className="flex justify-between text-[11px] text-slate-500 font-mono">
                <span>₹20,000</span>
                <span>₹60,000 (Avg Tier-1)</span>
                <span>₹2,00,000</span>
              </div>
            </div>

            {/* Slider 3: Current Liquid Savings */}
            <div className="space-y-2">
              <div className="flex justify-between items-center text-sm">
                <label className="text-slate-300 font-medium flex items-center gap-2">
                  <span>Current Liquid Savings</span>
                  <span className="text-[11px] text-slate-500">(Bank Balance, Liquid MFs)</span>
                </label>
                <div className="flex items-center space-x-1 font-mono font-bold text-emerald-300 bg-emerald-950/60 px-3 py-1 rounded-lg border border-emerald-500/30">
                  <span>₹</span>
                  <span>{Number(liquidSavings).toLocaleString('en-IN')}</span>
                </div>
              </div>
              <input
                type="range"
                min="50000"
                max="2500000"
                step="25000"
                value={liquidSavings}
                onChange={(e) => setLiquidSavings(Number(e.target.value))}
                className="w-full"
              />
              <div className="flex justify-between text-[11px] text-slate-500 font-mono">
                <span>₹50,000</span>
                <span>₹4,00,000</span>
                <span>₹25,00,000</span>
              </div>
            </div>

            {/* Slider 4: Target Survival Buffer Months */}
            <div className="space-y-2">
              <div className="flex justify-between items-center text-sm">
                <label className="text-slate-300 font-medium flex items-center gap-2">
                  <span>Target Survival Buffer</span>
                  <span className="text-[11px] text-slate-500">(Recommended 6–12 months)</span>
                </label>
                <div className="flex items-center space-x-1 font-mono font-bold text-amber-300 bg-amber-950/60 px-3 py-1 rounded-lg border border-amber-500/30">
                  <span>{bufferMonths} Months</span>
                </div>
              </div>
              <input
                type="range"
                min="3"
                max="18"
                step="1"
                value={bufferMonths}
                onChange={(e) => setBufferMonths(Number(e.target.value))}
                className="w-full"
              />
              <div className="flex justify-between text-[11px] text-slate-500 font-mono">
                <span>3 Months (Aggressive)</span>
                <span>9 Months (Balanced)</span>
                <span>18 Months (Conservative)</span>
              </div>
            </div>

          </div>
        </div>

        {/* Right Column (4 cols): Financial Safety Radar & Quick Actions */}
        <div className="lg:col-span-4 space-y-5">
          
          <div className="glass-panel rounded-3xl p-6 space-y-5 border border-slate-800">
            <h4 className="text-sm font-bold text-slate-300 uppercase tracking-wider flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-emerald-400" /> Financial Safety Index
            </h4>

            {/* Safety Score Meter */}
            <div className="flex items-center justify-between p-4 rounded-2xl bg-slate-900/90 border border-slate-800">
              <div>
                <span className="text-3xl font-black text-white">{safetyScore}%</span>
                <p className="text-xs text-slate-400 font-medium">{safetyTier}</p>
              </div>
              <div className="w-16 h-16 rounded-full flex items-center justify-center bg-slate-950 border-4 border-emerald-500/80 shadow-lg shadow-emerald-500/20">
                <ShieldCheck className="w-7 h-7 text-emerald-400" />
              </div>
            </div>

            {/* Financial Health Breakdown List */}
            <div className="space-y-2.5 text-xs">
              <div className="flex justify-between items-center py-1.5 border-b border-slate-800/80">
                <span className="text-slate-400">Monthly Savings Surplus:</span>
                <span className="font-bold text-indigo-300">₹{monthlySavingsRate.toLocaleString('en-IN')}</span>
              </div>
              <div className="flex justify-between items-center py-1.5 border-b border-slate-800/80">
                <span className="text-slate-400">Survival Buffer ({bufferMonths} mo):</span>
                <span className="font-bold text-white">₹{(monthlyExpenses * bufferMonths).toLocaleString('en-IN')}</span>
              </div>
              <div className="flex justify-between items-center py-1.5 border-b border-slate-800/80">
                <span className="text-slate-400">Total Capital Needed:</span>
                <span className="font-bold text-white">₹{totalCapitalNeeded.toLocaleString('en-IN')}</span>
              </div>
              <div className="flex justify-between items-center py-1.5">
                <span className="text-slate-400">Capital Deficit to Target:</span>
                <span className="font-bold text-amber-300">₹{capitalDeficit.toLocaleString('en-IN')}</span>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="pt-2 space-y-2">
              <button
                onClick={() => setActiveTab("scaling")}
                className="w-full py-2.5 px-4 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white text-xs font-bold shadow-lg shadow-emerald-600/20 flex items-center justify-center gap-2 cursor-pointer transition-all"
              >
                <span>Unlock ONDC & SISFS Grants</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>

              <button
                onClick={() => setActiveTab("sharktank")}
                className="w-full py-2.5 px-4 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-bold flex items-center justify-center gap-2 cursor-pointer transition-all border border-slate-700"
              >
                <span>Test Pitch with Shark Tank</span>
                <Zap className="w-3.5 h-3.5 text-amber-400" />
              </button>
            </div>

          </div>

        </div>

      </div>

    </div>
  );
}

import React, { useState, useEffect } from "react";
import { simulateONDC } from "../../services/api";
import { 
  ShoppingBag, 
  TrendingUp, 
  Percent, 
  Coins, 
  Truck, 
  Package, 
  Sparkles,
  Zap,
  CheckCircle2,
  ArrowRight
} from "lucide-react";

export default function ONDCSimulator() {
  const [sellingPrice, setSellingPrice] = useState(999);
  const [cogsCost, setCogsCost] = useState(350);
  const [monthlyUnits, setMonthlyUnits] = useState(500);
  const [mktCommissionPct, setMktCommissionPct] = useState(28);
  const [ondcCommissionPct, setOndcCommissionPct] = useState(4);
  const [data, setData] = useState(null);

  useEffect(() => {
    async function calc() {
      try {
        const res = await simulateONDC({
          selling_price: sellingPrice,
          cogs_cost: cogsCost,
          monthly_units: monthlyUnits,
          marketplace_commission_pct: mktCommissionPct,
          ondc_commission_pct: ondcCommissionPct,
          logistics_cost: 65,
          packaging_cost: 35,
        });
        setData(res);
      } catch (e) {
        // Fallback local
        const rev = sellingPrice * monthlyUnits;
        const mktUnitProfit = sellingPrice - cogsCost - (sellingPrice * (mktCommissionPct/100)) - 65 - 35 - (sellingPrice * 0.07);
        const ondcUnitProfit = sellingPrice - cogsCost - (sellingPrice * (ondcCommissionPct/100)) - 65 - 35;
        const mktAnnual = mktUnitProfit * monthlyUnits * 12;
        const ondcAnnual = ondcUnitProfit * monthlyUnits * 12;
        setData({
          monthly_revenue: rev,
          marketplace_net_margin_pct: Math.round((mktUnitProfit / sellingPrice) * 1000) / 10,
          marketplace_monthly_profit: mktUnitProfit * monthlyUnits,
          marketplace_annual_profit: mktAnnual,
          ondc_net_margin_pct: Math.round((ondcUnitProfit / sellingPrice) * 1000) / 10,
          ondc_monthly_profit: ondcUnitProfit * monthlyUnits,
          ondc_annual_profit: ondcAnnual,
          annual_profit_delta: ondcAnnual - mktAnnual,
          margin_lift_percentage: Math.round(((ondcUnitProfit - mktUnitProfit) / sellingPrice) * 1000) / 10,
          ondc_advantages: [
            `Save ₹${Math.round(sellingPrice * ((mktCommissionPct - ondcCommissionPct)/100))} per unit in commission fees alone (3-5% vs 25-35%)`,
            "Direct ownership of Indian buyer phone numbers and repeat remarketing data",
            "Zero arbitrary account suspensions by centralized marketplace gatekeepers",
            "Unbundled logistics via Shadowfax, Delhivery, and Shiprocket protocols"
          ],
          quick_commerce_strategy: {
            channel: "Quick Commerce (Blinkit, Zepto, Swiggy Instamart)",
            optimal_asp: "₹299 - ₹899",
            margin_buffer_needed: "40% - 50% gross margin to absorb 12-18% dark store listing fee",
            shelf_velocity_tactic: "Localized pin-code micro-campaigns to drive instant 10-minute cart conversions"
          }
        });
      }
    }
    calc();
  }, [sellingPrice, cogsCost, monthlyUnits, mktCommissionPct, ondcCommissionPct]);

  const annualDelta = data?.annual_profit_delta || 0;
  const marginLift = data?.margin_lift_percentage || 24;

  return (
    <div className="glass-panel rounded-3xl p-6 sm:p-7 space-y-6">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-800 pb-4">
        <div>
          <div className="flex items-center space-x-2">
            <h3 className="text-lg font-bold text-white flex items-center gap-2">
              <ShoppingBag className="w-5 h-5 text-emerald-400" /> ONDC vs Marketplace Margin Simulator
            </h3>
            <span className="px-2 py-0.5 text-[10px] font-bold bg-emerald-500/10 text-emerald-300 border border-emerald-500/30 rounded-full">
              Beckn Protocol
            </span>
          </div>
          <p className="text-xs text-slate-400">
            Compare real net margins between Open Network for Digital Commerce (3–5%) and Amazon/Swiggy (25–35%).
          </p>
        </div>

        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-xl bg-emerald-950/60 border border-emerald-500/30 text-xs font-bold text-emerald-300">
          <TrendingUp className="w-4 h-4" />
          <span>+{marginLift}% Net Margin Lift on ONDC</span>
        </div>
      </div>

      {/* Interactive Sliders Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        
        {/* Slider 1: Selling Price */}
        <div className="p-4 rounded-2xl bg-slate-900/80 border border-slate-800 space-y-2">
          <div className="flex justify-between items-center text-xs">
            <span className="text-slate-300 font-medium">Selling Price (ASP)</span>
            <span className="font-mono font-bold text-indigo-300 bg-indigo-950/60 px-2.5 py-0.5 rounded-md border border-indigo-500/30">
              ₹{sellingPrice.toLocaleString('en-IN')}
            </span>
          </div>
          <input
            type="range"
            min="199"
            max="4999"
            step="50"
            value={sellingPrice}
            onChange={(e) => setSellingPrice(Number(e.target.value))}
            className="w-full"
          />
          <div className="flex justify-between text-[10px] text-slate-500 font-mono">
            <span>₹199</span>
            <span>₹999</span>
            <span>₹4,999</span>
          </div>
        </div>

        {/* Slider 2: Product Cost (COGS) */}
        <div className="p-4 rounded-2xl bg-slate-900/80 border border-slate-800 space-y-2">
          <div className="flex justify-between items-center text-xs">
            <span className="text-slate-300 font-medium">Cost of Goods (COGS)</span>
            <span className="font-mono font-bold text-amber-300 bg-amber-950/60 px-2.5 py-0.5 rounded-md border border-amber-500/30">
              ₹{cogsCost.toLocaleString('en-IN')}
            </span>
          </div>
          <input
            type="range"
            min="50"
            max={Math.max(100, sellingPrice - 50)}
            step="25"
            value={cogsCost}
            onChange={(e) => setCogsCost(Number(e.target.value))}
            className="w-full"
          />
          <div className="flex justify-between text-[10px] text-slate-500 font-mono">
            <span>₹50</span>
            <span>₹{cogsCost}</span>
            <span>₹{sellingPrice - 50}</span>
          </div>
        </div>

        {/* Slider 3: Monthly Units */}
        <div className="p-4 rounded-2xl bg-slate-900/80 border border-slate-800 space-y-2">
          <div className="flex justify-between items-center text-xs">
            <span className="text-slate-300 font-medium">Monthly Units Sold</span>
            <span className="font-mono font-bold text-emerald-300 bg-emerald-950/60 px-2.5 py-0.5 rounded-md border border-emerald-500/30">
              {monthlyUnits.toLocaleString('en-IN')} units
            </span>
          </div>
          <input
            type="range"
            min="50"
            max="5000"
            step="50"
            value={monthlyUnits}
            onChange={(e) => setMonthlyUnits(Number(e.target.value))}
            className="w-full"
          />
          <div className="flex justify-between text-[10px] text-slate-500 font-mono">
            <span>50</span>
            <span>500 (Early Scale)</span>
            <span>5,000</span>
          </div>
        </div>

      </div>

      {/* Side-by-Side Profit Delta Comparison Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        
        {/* Marketplace Card */}
        <div className="p-5 rounded-3xl bg-slate-900/90 border border-slate-800 space-y-4">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">
              Traditional Aggregators (Amazon / Swiggy)
            </span>
            <span className="text-[10px] font-mono text-rose-400 bg-rose-950/60 px-2 py-0.5 rounded border border-rose-500/30">
              {mktCommissionPct}% Take-Rate + 7% Ads
            </span>
          </div>

          <div className="flex items-baseline justify-between">
            <div>
              <span className="text-xs text-slate-400">Net Profit Margin:</span>
              <div className="text-2xl font-black text-slate-200">
                {data?.marketplace_net_margin_pct || 18}%
              </div>
            </div>
            <div className="text-right">
              <span className="text-xs text-slate-400">Annual Net Profit:</span>
              <div className="text-xl font-bold font-mono text-slate-300">
                ₹{Math.round(data?.marketplace_annual_profit || 0).toLocaleString('en-IN')}
              </div>
            </div>
          </div>

          <div className="text-[11px] text-slate-400 space-y-1 pt-2 border-t border-slate-800/80">
            <p>• High marketplace take-rate squeezes unit profitability.</p>
            <p>• Mandatory sponsored ads required to get search visibility.</p>
            <p>• Zero direct customer data or contact numbers retained.</p>
          </div>
        </div>

        {/* ONDC Protocol Card (Highlighted) */}
        <div className="p-5 rounded-3xl bg-gradient-to-br from-emerald-950/50 via-slate-900/90 to-teal-950/50 border-2 border-emerald-500/50 shadow-xl shadow-emerald-500/10 space-y-4 relative">
          <div className="absolute -top-3 right-4 px-2.5 py-0.5 rounded-full bg-emerald-500 text-slate-950 text-[10px] font-black uppercase tracking-wider">
            WINNER
          </div>

          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-emerald-400 uppercase tracking-wider flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5 text-amber-400" /> ONDC Open Protocol Rails
            </span>
            <span className="text-[10px] font-mono text-emerald-300 bg-emerald-950/80 px-2 py-0.5 rounded border border-emerald-500/40">
              {ondcCommissionPct}% Network Fee
            </span>
          </div>

          <div className="flex items-baseline justify-between">
            <div>
              <span className="text-xs text-slate-400">Net Profit Margin:</span>
              <div className="text-3xl font-black text-emerald-300">
                {data?.ondc_net_margin_pct || 44}%
              </div>
            </div>
            <div className="text-right">
              <span className="text-xs text-slate-400">Annual Net Profit:</span>
              <div className="text-2xl font-bold font-mono text-emerald-400">
                ₹{Math.round(data?.ondc_annual_profit || 0).toLocaleString('en-IN')}
              </div>
            </div>
          </div>

          <div className="text-[11px] text-emerald-200/90 space-y-1 pt-2 border-t border-emerald-500/20">
            <p>• <strong>+₹{Math.round(annualDelta).toLocaleString('en-IN')}</strong> additional profit into founder bank account.</p>
            <p>• 100% direct customer data ownership for zero-cost repeat orders.</p>
            <p>• Unbundled logistics partner choice (Shiprocket, Delhivery).</p>
          </div>
        </div>

      </div>

      {/* Quick Commerce Strategy Blueprint */}
      <div className="p-4 rounded-2xl bg-slate-950/70 border border-slate-800 space-y-2.5">
        <h4 className="text-xs font-bold text-white flex items-center gap-2">
          <Zap className="w-4 h-4 text-amber-400" /> Quick Commerce (Blinkit / Zepto / Instamart) 10-Minute Playbook
        </h4>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
          <div className="p-3 rounded-xl bg-slate-900 border border-slate-800">
            <span className="text-slate-400 text-[10px] uppercase font-bold">Optimal ASP Range</span>
            <p className="font-bold text-white mt-0.5">₹299 – ₹899</p>
            <span className="text-[10px] text-slate-500">Impulse buy sweet-spot</span>
          </div>
          <div className="p-3 rounded-xl bg-slate-900 border border-slate-800">
            <span className="text-slate-400 text-[10px] uppercase font-bold">Gross Margin Buffer</span>
            <p className="font-bold text-emerald-400 mt-0.5">45% – 55% Margin</p>
            <span className="text-[10px] text-slate-500">Absorbs 14% dark store fee</span>
          </div>
          <div className="p-3 rounded-xl bg-slate-900 border border-slate-800">
            <span className="text-slate-400 text-[10px] uppercase font-bold">Shelf Velocity Tactic</span>
            <p className="font-bold text-indigo-300 mt-0.5">Pin-Code Micro Ads</p>
            <span className="text-[10px] text-slate-500">Target top 50 Bangalore dark stores</span>
          </div>
        </div>
      </div>

    </div>
  );
}

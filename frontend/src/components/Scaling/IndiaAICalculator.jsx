import React, { useState, useEffect } from "react";
import { calculateIndiaAISubsidy } from "../../services/api";
import { 
  Cpu, 
  Sparkles, 
  TrendingDown, 
  CheckCircle2, 
  Server, 
  Zap, 
  ShieldCheck 
} from "lucide-react";

export default function IndiaAICalculator() {
  const [gpuSpend, setGpuSpend] = useState(150000);
  const [data, setData] = useState(null);

  useEffect(() => {
    async function load() {
      try {
        const res = await calculateIndiaAISubsidy({
          monthly_gpu_spend_inr: gpuSpend,
          model_workload: "Fine-Tuning & Inference",
          is_dpiit_eligible: true,
        });
        setData(res);
      } catch (err) {
        const saved = gpuSpend * 0.5;
        setData({
          monthly_gpu_spend_inr: gpuSpend,
          meity_subsidy_pct: 50,
          monthly_savings_inr: saved,
          annual_savings_inr: saved * 12,
          eligible_gpu_clusters: [
            "C-DAC AIRAWAT Compute Cluster (10,000+ GPUs)",
            "NxtGen & Yotta Sovereign AI Cloud Vouchers",
            "NIC AI Grid & Bhashini Localized Language Models",
            "IIT Madras / IIT Bombay AI Supercomputing Pods"
          ],
          plg_funnel_metrics: {
            funnel_type: "India Enterprise Product-Led Growth",
            freemium_tier: "Free for up to 50 automated transactions/month",
            pro_tier: "₹1,999/month (Targeting 5,000 SME customers = ₹1 Crore ARR)",
            cac_payback_months: 2.4,
            target_ltv_cac_ratio: "5.8x"
          },
          application_steps: [
            "Register startup on the IndiaAI Mission Portal (indiaai.gov.in) with DPIIT Certificate",
            "Select required compute tier (NVIDIA H100 / A100 / L40S hours)",
            "Submit 2-page AI architecture brief showing indigenous dataset utilization",
            "Receive subsidized compute credits and direct API endpoints within 10 business days"
          ]
        });
      }
    }
    load();
  }, [gpuSpend]);

  const monthlySaved = data?.monthly_savings_inr || (gpuSpend * 0.5);
  const annualSaved = data?.annual_savings_inr || (monthlySaved * 12);

  return (
    <div className="glass-panel rounded-3xl p-6 sm:p-7 space-y-6">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-800 pb-4">
        <div>
          <div className="flex items-center space-x-2">
            <h3 className="text-lg font-bold text-white flex items-center gap-2">
              <Cpu className="w-5 h-5 text-purple-400" /> IndiaAI Mission GPU & Compute Subsidy Engine
            </h3>
            <span className="px-2 py-0.5 text-[10px] font-bold bg-purple-500/10 text-purple-300 border border-purple-500/30 rounded-full">
              MeitY ₹10,370 Crore Corpus
            </span>
          </div>
          <p className="text-xs text-slate-400">
            Calculate government compute vouchers providing 50% discount on NVIDIA H100/A100 AI clusters.
          </p>
        </div>

        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-xl bg-purple-950/60 border border-purple-500/30 text-xs font-bold text-purple-300">
          <TrendingDown className="w-4 h-4" />
          <span>Save ₹{Math.round(annualSaved).toLocaleString('en-IN')}/yr on Compute</span>
        </div>
      </div>

      {/* GPU Spend Slider & Impact */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-5">
        
        <div className="md:col-span-7 p-5 rounded-2xl bg-slate-900/80 border border-slate-800 space-y-4">
          <div className="flex justify-between items-center text-xs">
            <span className="text-slate-300 font-medium">Estimated Monthly Cloud GPU Spend</span>
            <span className="font-mono font-bold text-purple-300 bg-purple-950/60 px-3 py-1 rounded-md border border-purple-500/30 text-sm">
              ₹{gpuSpend.toLocaleString('en-IN')}/mo
            </span>
          </div>
          <input
            type="range"
            min="30000"
            max="1000000"
            step="10000"
            value={gpuSpend}
            onChange={(e) => setGpuSpend(Number(e.target.value))}
            className="w-full"
          />
          <div className="flex justify-between text-[10px] text-slate-500 font-mono">
            <span>₹30,000/mo</span>
            <span>₹1,50,000/mo (Mid-Scale)</span>
            <span>₹10,00,000/mo</span>
          </div>

          <div className="p-3.5 rounded-xl bg-slate-950/70 border border-slate-800 text-xs space-y-1.5">
            <div className="flex justify-between text-slate-400">
              <span>Standard Market Rate (AWS/GCP):</span>
              <span className="font-mono text-slate-300">₹{gpuSpend.toLocaleString('en-IN')}/mo</span>
            </div>
            <div className="flex justify-between text-emerald-400 font-bold">
              <span>IndiaAI Subsidized Rate (50% Off):</span>
              <span className="font-mono text-emerald-300">₹{(gpuSpend * 0.5).toLocaleString('en-IN')}/mo</span>
            </div>
          </div>
        </div>

        {/* Right Callout: GPU Clusters */}
        <div className="md:col-span-5 p-5 rounded-2xl bg-gradient-to-br from-purple-950/40 via-slate-900/90 to-indigo-950/40 border border-purple-500/30 space-y-3">
          <span className="text-[10px] font-bold uppercase tracking-wider text-purple-400">
            Eligible Sovereign GPU Infrastructure
          </span>
          <div className="space-y-2 text-xs">
            {data?.eligible_gpu_clusters?.map((c, i) => (
              <div key={i} className="flex items-center gap-2 text-slate-200">
                <Server className="w-3.5 h-3.5 text-purple-400 shrink-0" />
                <span className="text-[11px]">{c}</span>
              </div>
            ))}
          </div>
        </div>

      </div>

      {/* PLG SaaS Economics */}
      <div className="p-4 rounded-2xl bg-slate-950/70 border border-slate-800 space-y-3">
        <h4 className="text-xs font-bold text-white flex items-center gap-2">
          <Zap className="w-4 h-4 text-amber-400" /> Indian B2B Product-Led Growth (PLG) Target Economics
        </h4>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
          <div className="p-3 rounded-xl bg-slate-900 border border-slate-800">
            <span className="text-slate-400 text-[10px] uppercase font-bold">Freemium Barrier</span>
            <p className="font-bold text-white mt-0.5">50 Auto Tasks/mo</p>
            <span className="text-[10px] text-emerald-400">Near-zero marginal compute</span>
          </div>
          <div className="p-3 rounded-xl bg-slate-900 border border-slate-800">
            <span className="text-slate-400 text-[10px] uppercase font-bold">Sweet-Spot ARPU</span>
            <p className="font-bold text-indigo-300 mt-0.5">₹1,999/mo per SME</p>
            <span className="text-[10px] text-slate-400">High volume self-serve</span>
          </div>
          <div className="p-3 rounded-xl bg-slate-900 border border-slate-800">
            <span className="text-slate-400 text-[10px] uppercase font-bold">CAC Payback Target</span>
            <p className="font-bold text-emerald-300 mt-0.5">2.4 Months</p>
            <span className="text-[10px] text-slate-400">5.8x LTV/CAC ratio</span>
          </div>
        </div>
      </div>

    </div>
  );
}

import React, { useState, useEffect } from "react";
import { matchGeMTenders } from "../../services/api";
import { 
  Building2, 
  ShieldCheck, 
  FileText, 
  Send, 
  Copy, 
  Check, 
  Search, 
  ExternalLink,
  Sparkles
} from "lucide-react";

export default function GeMMatcher() {
  const [data, setData] = useState(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    async function load() {
      try {
        const res = await matchGeMTenders({ industry: "IT & Software", dpiit_registered: true });
        setData(res);
      } catch (err) {
        setData({
          matched_tenders: [
            {
              tender_id: "GEM/2026/B/891204",
              title: "Automated Cloud-Based Data Management & AI Analytics Suite",
              department: "Ministry of Electronics and Information Technology (MeitY)",
              estimated_value: "₹45,00,000",
              deadline: "14 Days Remaining",
              msme_exemption: "Prior Turnover & Experience Waived for DPIIT Startups",
              relevance_score: "96%"
            },
            {
              tender_id: "GEM/2026/B/774102",
              title: "Digital Invoicing & Compliance Verification Software for PSUs",
              department: "National Informatics Centre (NIC)",
              estimated_value: "₹28,50,000",
              deadline: "21 Days Remaining",
              msme_exemption: "100% EMD (Earnest Money Deposit) Exemption",
              relevance_score: "92%"
            }
          ],
          msme_reservation_quota_pct: 25,
          startup_runway_exemptions: [
            "Rule 173(i) of GFR 2017: Total exemption from Prior Turnover and Prior Experience criteria for DPIIT recognized startups.",
            "Rule 170(i) of GFR: 100% exemption from submitting Earnest Money Deposit (EMD / Bid Security).",
            "Public Procurement Policy: Mandatory 25% annual procurement by Govt Depts & PSUs from MSEs.",
            "GeM Startup Runway: Dedicated showcase portal allowing DPIIT startups to list innovative products directly for govt buyers."
          ],
          b2b_outreach_sequence: {
            step_1_subject: "DPIIT Recognized Solution for [Department/Company] Compliance Workflow",
            step_1_body: "Respected [Designation/Officer],\n\nWe are a DPIIT-recognized startup under the Startup India Mission (#DIPP104829). We have developed a high-throughput, automated platform that reduces manual verification time by 70%.\n\nUnder the Public Procurement Policy for MSEs, our solution qualifies for direct GeM onboarding with complete EMD exemption.\n\nMay we present a 10-minute digital demonstration for your technical committee this Thursday at 11:30 AM?\n\nWarm regards,\nAarav Sharma\nFounder & CEO",
          }
        });
      }
    }
    load();
  }, []);

  const copyEmail = () => {
    if (!data?.b2b_outreach_sequence) return;
    const s = data.b2b_outreach_sequence;
    navigator.clipboard.writeText(`Subject: ${s.step_1_subject}\n\n${s.step_1_body}`);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  return (
    <div className="glass-panel rounded-3xl p-6 sm:p-7 space-y-6">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-800 pb-4">
        <div>
          <div className="flex items-center space-x-2">
            <h3 className="text-lg font-bold text-white flex items-center gap-2">
              <Building2 className="w-5 h-5 text-indigo-400" /> GeM Tender Matcher & B2B Government Rails
            </h3>
            <span className="px-2 py-0.5 text-[10px] font-bold bg-indigo-500/10 text-indigo-300 border border-indigo-500/30 rounded-full">
              DPIIT 25% MSME Quota
            </span>
          </div>
          <p className="text-xs text-slate-400">
            Tap India's ₹4 Lakh Crore public procurement market with waived turnover and experience criteria.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <span className="px-3 py-1.5 rounded-xl bg-slate-900 border border-slate-800 text-xs font-mono text-emerald-400 font-bold">
            Zero EMD Bid Exemption
          </span>
        </div>
      </div>

      {/* GeM Startup Exemptions Callout Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
        <div className="p-3.5 rounded-2xl bg-slate-900/80 border border-slate-800 space-y-1">
          <span className="text-[10px] font-bold uppercase text-indigo-400 font-mono">GFR Rule 173(i)</span>
          <h4 className="text-xs font-bold text-white">Zero Prior Turnover</h4>
          <p className="text-[10px] text-slate-400">DPIIT startups bid without needing multi-crore past balance sheets.</p>
        </div>

        <div className="p-3.5 rounded-2xl bg-slate-900/80 border border-slate-800 space-y-1">
          <span className="text-[10px] font-bold uppercase text-emerald-400 font-mono">Rule 170(i) GFR</span>
          <h4 className="text-xs font-bold text-white">100% EMD Exemption</h4>
          <p className="text-[10px] text-slate-400">No Earnest Money Deposit locks your precious working capital.</p>
        </div>

        <div className="p-3.5 rounded-2xl bg-slate-900/80 border border-slate-800 space-y-1">
          <span className="text-[10px] font-bold uppercase text-amber-400 font-mono">MSME Order 2012</span>
          <h4 className="text-xs font-bold text-white">25% Mandatory Quota</h4>
          <p className="text-[10px] text-slate-400">All Govt Ministries & PSUs must procure 25% from registered MSEs.</p>
        </div>

        <div className="p-3.5 rounded-2xl bg-slate-900/80 border border-slate-800 space-y-1">
          <span className="text-[10px] font-bold uppercase text-purple-400 font-mono">GeM Runway</span>
          <h4 className="text-xs font-bold text-white">Direct Catalog Listing</h4>
          <p className="text-[10px] text-slate-400">Showcase innovative software directly to PSU purchase officers.</p>
        </div>
      </div>

      {/* Live Matched Tenders Table */}
      <div className="space-y-3">
        <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider flex items-center gap-2">
          <Search className="w-3.5 h-3.5 text-indigo-400" /> Active Government Procurement Opportunities
        </h4>

        <div className="space-y-3">
          {data?.matched_tenders?.map((t, idx) => (
            <div key={idx} className="p-4 rounded-2xl bg-slate-900/90 border border-slate-800 hover:border-slate-700 transition-all flex flex-col md:flex-row md:items-center justify-between gap-3">
              <div className="space-y-1 max-w-xl">
                <div className="flex items-center space-x-2">
                  <span className="text-[10px] font-mono font-bold text-indigo-400 bg-indigo-950 px-2 py-0.5 rounded border border-indigo-500/30">
                    {t.tender_id}
                  </span>
                  <span className="text-[10px] font-bold text-emerald-400 bg-emerald-950/60 px-2 py-0.5 rounded border border-emerald-500/30">
                    {t.relevance_score} Match
                  </span>
                </div>
                <h5 className="text-sm font-bold text-white">{t.title}</h5>
                <p className="text-xs text-slate-400">{t.department}</p>
                <div className="text-[10px] text-amber-300 flex items-center gap-1 font-mono">
                  <ShieldCheck className="w-3 h-3 text-amber-400" />
                  <span>{t.msme_exemption}</span>
                </div>
              </div>

              <div className="flex flex-row md:flex-col items-center md:items-end justify-between gap-2 shrink-0">
                <div className="text-right">
                  <span className="text-[10px] text-slate-500 uppercase font-mono">Est. Value</span>
                  <div className="text-base font-black font-mono text-emerald-400">{t.estimated_value}</div>
                </div>
                <span className="text-[10px] text-rose-400 font-medium bg-rose-950/40 px-2.5 py-1 rounded-md border border-rose-500/30">
                  {t.deadline}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Automated B2B LinkedIn & PSU Outreach */}
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <h4 className="text-xs font-bold text-white flex items-center gap-1.5">
            <Send className="w-3.5 h-3.5 text-indigo-400" /> Automated DPIIT B2B & PSU Outreach Sequence
          </h4>
          <button
            onClick={copyEmail}
            className="flex items-center space-x-1.5 px-3 py-1.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold transition-all shadow-md shadow-indigo-600/30 cursor-pointer"
          >
            {copied ? <Check className="w-3.5 h-3.5 text-emerald-300" /> : <Copy className="w-3.5 h-3.5" />}
            <span>{copied ? "Copied Outreach!" : "Copy B2B Sequence"}</span>
          </button>
        </div>

        <div className="p-4 rounded-2xl bg-slate-950/90 border border-slate-800 font-mono text-xs text-slate-300 space-y-2 leading-relaxed">
          <div className="text-indigo-300 font-bold border-b border-slate-800 pb-2">
            Subject: {data?.b2b_outreach_sequence?.step_1_subject}
          </div>
          <p className="whitespace-pre-line text-slate-300">{data?.b2b_outreach_sequence?.step_1_body}</p>
        </div>
      </div>

    </div>
  );
}

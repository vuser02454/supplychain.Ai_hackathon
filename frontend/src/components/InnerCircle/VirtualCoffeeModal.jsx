import React, { useState } from "react";
import { useFounder } from "../../context/FounderContext";
import { bookVirtualCoffee } from "../../services/api";
import { 
  Coffee, 
  X, 
  Send, 
  CheckCircle2, 
  Calendar, 
  Clock, 
  Copy, 
  Check, 
  MessageSquare,
  Sparkles,
  Loader2
} from "lucide-react";

export default function VirtualCoffeeModal({ mentor, onClose }) {
  const { founderName, startupIdea } = useFounder();
  const [selectedSlot, setSelectedSlot] = useState(mentor.available_slots[0]);
  const [isLoading, setIsLoading] = useState(false);
  const [bookingResult, setBookingResult] = useState(null);
  const [copied, setCopied] = useState(false);

  const handleBook = async (e) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      const res = await bookVirtualCoffee({
        mentor_id: mentor.id,
        founder_name: founderName || "Aarav Sharma",
        founder_background: "Senior Full-Stack Engineer / Tech Lead",
        startup_idea: startupIdea || "B2B SaaS Compliance",
        proposed_date: selectedSlot.split(" ")[0] || "Tomorrow",
        proposed_time: selectedSlot.split(" ").slice(1).join(" ") || "4:30 PM",
      });
      setBookingResult(res);
    } catch (err) {
      console.warn("Using fallback local booking result");
      setBookingResult({
        booking_id: 101,
        mentor_name: mentor.name,
        mentor_role: mentor.role,
        status: "CONFIRMED",
        cold_pitch_email: `Subject: 15-min Coffee & Feedback: ${startupIdea?.slice(0, 35)}...\n\nHi ${mentor.name.split(" ")[0]},\n\nI've been closely following your journey in the Indian startup ecosystem. I am transitioning from a senior engineering role to build ${startupIdea}.\n\nWe have mathematically modeled our runway and unit economics for the Indian market, targeting native ONDC/GeM digital rails. I would deeply value your 15-minute perspective.\n\nProposed slot: ${selectedSlot}.\n\nBest regards,\n${founderName || "Aarav Sharma"}`,
        meeting_agenda: [
          "1. Context (2 mins): Founder background, ₹1.5L salary transition & runway model.",
          "2. Core Thesis (5 mins): Solution architecture & Indian market competitive moat.",
          "3. Specific Ask (5 mins): Feedback on ONDC/GeM distribution & SISFS grant strategy.",
          "4. Next Steps (3 mins): Advice on pilot enterprise introductions & advisory alignment."
        ],
        simulated_mentor_response: `Hey ${founderName || "Aarav"}! Appreciate the crisp, metrics-first pitch—it stands out from typical generic requests. The premise sounds very relevant given India's digital public infrastructure push. I've confirmed our slot for ${selectedSlot}. Please ensure your 1-Page Blueprint is handy!`
      });
    } finally {
      setIsLoading(false);
    }
  };

  const copyEmail = () => {
    if (!bookingResult?.cold_pitch_email) return;
    navigator.clipboard.writeText(bookingResult.cold_pitch_email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
      <div className="relative w-full max-w-2xl bg-slate-900 border border-slate-800 rounded-3xl p-6 sm:p-7 shadow-2xl space-y-5 max-h-[90vh] overflow-y-auto no-scrollbar">
        
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-5 right-5 p-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-white transition-all cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>

        {/* Modal Header */}
        <div className="flex items-center space-x-3.5 border-b border-slate-800 pb-4">
          <div className="text-3xl p-2 rounded-2xl bg-slate-950 border border-slate-800">
            {mentor.avatar}
          </div>
          <div>
            <h3 className="text-base font-bold text-white">
              Schedule 15-Minute Virtual Coffee with {mentor.name}
            </h3>
            <p className="text-xs text-slate-400">{mentor.role}</p>
          </div>
        </div>

        {!bookingResult ? (
          <form onSubmit={handleBook} className="space-y-4">
            
            {/* Slot Picker */}
            <div className="space-y-2">
              <label className="text-xs font-bold text-slate-300 flex items-center gap-1.5">
                <Clock className="w-3.5 h-3.5 text-indigo-400" /> Select an Open Consultation Slot
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                {mentor.available_slots.map((slot, i) => (
                  <button
                    key={i}
                    type="button"
                    onClick={() => setSelectedSlot(slot)}
                    className={`p-3 rounded-xl border text-xs font-medium transition-all text-center cursor-pointer ${
                      selectedSlot === slot
                        ? "border-indigo-500 bg-indigo-950/60 text-white font-bold shadow-md shadow-indigo-500/20"
                        : "border-slate-800 bg-slate-950/60 text-slate-300 hover:border-slate-700"
                    }`}
                  >
                    {slot}
                  </button>
                ))}
              </div>
            </div>

            {/* AI Pitch Preview Notice */}
            <div className="p-3.5 rounded-2xl bg-indigo-950/30 border border-indigo-500/20 text-xs text-indigo-200/90 space-y-1">
              <div className="font-bold text-indigo-300 flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5 text-amber-400" /> AI Personalized Cold Outreach
              </div>
              <p className="text-[11px] text-slate-300">
                Venture will craft a customized, metrics-driven email highlighting your Indian runway model and {mentor.specialties[0]} alignment.
              </p>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={isLoading}
              className="w-full py-3 rounded-2xl bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 text-white text-xs font-bold shadow-lg shadow-indigo-600/30 transition-all flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
            >
              {isLoading ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span>Synthesizing Personalized Pitch...</span>
                </>
              ) : (
                <>
                  <Coffee className="w-4 h-4" />
                  <span>Generate Pitch & Confirm 15-Min Coffee</span>
                </>
              )}
            </button>

          </form>
        ) : (
          <div className="space-y-4 pt-2">
            
            {/* Confirmation Banner */}
            <div className="p-4 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 flex items-center gap-3">
              <CheckCircle2 className="w-6 h-6 text-emerald-400 shrink-0" />
              <div>
                <h4 className="text-xs font-bold text-emerald-300">Coffee Slot Confirmed & Simulated!</h4>
                <p className="text-[11px] text-slate-300">
                  {mentor.name} has reserved the slot for <strong className="text-white">{selectedSlot}</strong>.
                </p>
              </div>
            </div>

            {/* Simulated Live Mentor Response */}
            <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800 space-y-2">
              <span className="text-[10px] font-bold uppercase tracking-wider text-amber-400 flex items-center gap-1.5">
                <MessageSquare className="w-3.5 h-3.5 text-amber-400" /> Simulated Live Mentor Response (Stage Demo)
              </span>
              <p className="text-xs text-slate-200 italic leading-relaxed whitespace-pre-line bg-slate-900/80 p-3 rounded-xl border border-slate-800">
                "{bookingResult.simulated_mentor_response}"
              </p>
            </div>

            {/* AI Cold Pitch Email */}
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-slate-300">AI-Crafted Cold Outreach Memo</span>
                <button
                  onClick={copyEmail}
                  className="flex items-center space-x-1 text-[11px] font-bold text-indigo-400 hover:text-indigo-300 cursor-pointer"
                >
                  {copied ? <Check className="w-3 h-3 text-emerald-400" /> : <Copy className="w-3 h-3" />}
                  <span>{copied ? "Copied!" : "Copy Email"}</span>
                </button>
              </div>
              <div className="p-3.5 rounded-xl bg-slate-950 border border-slate-800 font-mono text-[11px] text-slate-300 whitespace-pre-line leading-relaxed">
                {bookingResult.cold_pitch_email}
              </div>
            </div>

            {/* Meeting Agenda */}
            <div className="p-3.5 rounded-xl bg-slate-950 border border-slate-800 space-y-1.5 text-xs text-slate-300">
              <span className="text-[10px] uppercase font-bold text-indigo-400 tracking-wider">
                15-Minute Structured Agenda
              </span>
              {bookingResult.meeting_agenda?.map((ag, i) => (
                <div key={i} className="text-[11px] text-slate-300">• {ag}</div>
              ))}
            </div>

            <button
              onClick={onClose}
              className="w-full py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-white text-xs font-bold transition-all cursor-pointer"
            >
              Done & Return to Inner Circle
            </button>

          </div>
        )}

      </div>
    </div>
  );
}

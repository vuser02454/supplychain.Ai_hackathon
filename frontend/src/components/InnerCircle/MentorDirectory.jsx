import React, { useState, useEffect } from "react";
import { getMentors } from "../../services/api";
import VirtualCoffeeModal from "./VirtualCoffeeModal";
import { 
  Users, 
  Sparkles, 
  Coffee, 
  Award, 
  Calendar, 
  CheckCircle2, 
  Briefcase 
} from "lucide-react";

export default function MentorDirectory() {
  const [mentors, setMentors] = useState([]);
  const [selectedMentor, setSelectedMentor] = useState(null);

  useEffect(() => {
    async function load() {
      try {
        const res = await getMentors();
        setMentors(res);
      } catch (err) {
        console.warn("Using fallback local mentors");
        setMentors([
          {
            id: "m1",
            name: "Kunal Deshmukh",
            role: "Founder & 2x Exited Entrepreneur (FinTech & B2B)",
            badge: "Angel Investor (24+ Portfolio Companies)",
            specialties: ["B2B Sales in India", "SISFS / Angel Grants", "Unit Economics"],
            avatar: "👨‍💼",
            available_slots: ["Tomorrow 4:30 PM", "Thursday 11:00 AM", "Friday 6:00 PM"],
            bio: "Scaled B2B invoicing SaaS from zero to ₹40 Crore ARR before acquisition. Deep expertise in Indian enterprise sales and DPIIT public procurement."
          },
          {
            id: "m2",
            name: "Pooja Singhania",
            role: "D2C Brand Architect & Ex-CMO",
            badge: "E-Commerce & Quick Commerce Specialist",
            specialties: ["ONDC Integration", "Blinkit/Zepto Shelf Velocity", "Influencer ROI"],
            avatar: "👩‍💼",
            available_slots: ["Wednesday 3:00 PM", "Friday 5:00 PM", "Saturday 10:00 AM"],
            bio: "Built and scaled 3 household D2C brands on Amazon, Nykaa, and Blinkit. Master of organic packaging hooks and unbundled logistics."
          },
          {
            id: "m3",
            name: "Dr. Arvind Venkatesh",
            role: "DeepTech & AI Research Partner",
            badge: "Ex-IITM Incubation / IndiaAI Advisor",
            specialties: ["IndiaAI GPU Subsidies", "Proprietary IP & Patents", "Enterprise Moats"],
            avatar: "👨‍🔬",
            available_slots: ["Thursday 2:00 PM", "Friday 11:30 AM", "Monday 4:00 PM"],
            bio: "Advises MeitY on compute grants and has mentored 40+ deeptech AI startups through TRL-4 to commercial scaling."
          },
          {
            id: "m4",
            name: "Rohan Kamath",
            role: "Bootstrapped SaaS Pioneer",
            badge: "Zero-Dilution Hero (₹15 Cr ARR, 65% Net Margin)",
            specialties: ["Lean Engineering", "Low-Code MVP Launch", "Section 80-IAC Tax Planning"],
            avatar: "🧑‍💻",
            available_slots: ["Tuesday 6:30 PM", "Thursday 7:00 PM", "Sunday 11:00 AM"],
            bio: "Bootstrapped a developer workflow tool with just ₹50k personal savings. Staunch advocate for zero equity dilution and day-1 profitability."
          }
        ]);
      }
    }
    load();
  }, []);

  return (
    <div className="space-y-6">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-800 pb-4">
        <div>
          <div className="flex items-center space-x-2">
            <h3 className="text-lg font-bold text-white flex items-center gap-2">
              <Users className="w-5 h-5 text-indigo-400" /> Curated Indian Mentor & Operator Directory
            </h3>
            <span className="px-2 py-0.5 text-[10px] font-bold bg-indigo-500/10 text-indigo-300 border border-indigo-500/30 rounded-full">
              Tier-1 Network Access
            </span>
          </div>
          <p className="text-xs text-slate-400">
            Book high-impact 15-minute 1-on-1 consultations with verified Indian operators and angel investors.
          </p>
        </div>
      </div>

      {/* Mentor Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {mentors.map((m) => (
          <div
            key={m.id}
            className="p-5 rounded-3xl bg-slate-900/80 border border-slate-800 hover:border-slate-700 transition-all flex flex-col justify-between space-y-4"
          >
            <div className="space-y-3">
              <div className="flex items-start justify-between">
                <div className="flex items-center space-x-3">
                  <div className="text-3xl p-2 rounded-2xl bg-slate-950 border border-slate-800">
                    {m.avatar}
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-white">{m.name}</h4>
                    <p className="text-xs text-slate-400">{m.role}</p>
                  </div>
                </div>
                <span className="text-[10px] font-bold font-mono text-indigo-300 bg-indigo-950/60 px-2 py-0.5 rounded border border-indigo-500/30">
                  {m.badge}
                </span>
              </div>

              <p className="text-xs text-slate-300 leading-relaxed">{m.bio}</p>

              {/* Specialties */}
              <div className="flex flex-wrap gap-1.5 pt-1">
                {m.specialties.map((s, i) => (
                  <span
                    key={i}
                    className="text-[10px] bg-slate-950 px-2.5 py-1 rounded-lg text-slate-300 border border-slate-800 font-medium"
                  >
                    {s}
                  </span>
                ))}
              </div>
            </div>

            {/* Book Button */}
            <div className="pt-3 border-t border-slate-800/80 flex items-center justify-between">
              <div className="text-[11px] text-slate-400 flex items-center gap-1.5 font-mono">
                <Calendar className="w-3.5 h-3.5 text-indigo-400" />
                <span>Next Slot: {m.available_slots[0]}</span>
              </div>

              <button
                onClick={() => setSelectedMentor(m)}
                className="px-3.5 py-2 rounded-xl bg-gradient-to-r from-indigo-600 to-indigo-500 hover:from-indigo-500 hover:to-indigo-400 text-white text-xs font-bold shadow-md shadow-indigo-600/30 transition-all flex items-center gap-1.5 cursor-pointer"
              >
                <Coffee className="w-3.5 h-3.5" />
                <span>Book 15-Min Coffee</span>
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Virtual Coffee Booking Modal */}
      {selectedMentor && (
        <VirtualCoffeeModal
          mentor={selectedMentor}
          onClose={() => setSelectedMentor(null)}
        />
      )}

    </div>
  );
}

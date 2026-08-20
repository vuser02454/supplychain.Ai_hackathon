import React, { useState } from "react";
import { FounderProvider, useFounder } from "./context/FounderContext";
import Header from "./components/Header";

// Module 1: The Launchpad
import RunwayCalculator from "./components/Launchpad/RunwayCalculator";
import MVPCostOptimizer from "./components/Launchpad/MVPCostOptimizer";
import IncomeAccelerator from "./components/Launchpad/IncomeAccelerator";

// Module 2: The Scaling Engine
import ONDCSimulator from "./components/Scaling/ONDCSimulator";
import GeMMatcher from "./components/Scaling/GeMMatcher";
import IndiaAICalculator from "./components/Scaling/IndiaAICalculator";
import SISFSGrantGenerator from "./components/Scaling/SISFSGrantGenerator";

// Module 3: Shark Tank Arena
import PitchArena from "./components/SharkTank/PitchArena";

// Module 4: VentureBot
import CoFounderChat from "./components/VentureBot/CoFounderChat";

// Module 5: The Inner Circle
import MentorDirectory from "./components/InnerCircle/MentorDirectory";
import BlueprintStudio from "./components/InnerCircle/BlueprintStudio";

import { 
  Rocket, 
  TrendingUp, 
  Flame, 
  Bot, 
  Users, 
  Layers, 
  ShoppingBag, 
  Building2, 
  Cpu, 
  FileCheck,
  FileText,
  Sparkles,
  ShieldCheck,
  Heart
} from "lucide-react";

function MainDashboard() {
  const { activeTab } = useFounder();
  const [launchpadSubTab, setLaunchpadSubTab] = useState("runway");
  const [scalingSubTab, setScalingSubTab] = useState("ondc");
  const [innerCircleSubTab, setInnerCircleSubTab] = useState("blueprint");

  return (
    <div className="min-h-screen bg-[#080c14] text-slate-100 flex flex-col justify-between">
      
      {/* Sticky Header with Persistent Context Pill */}
      <div>
        <Header />

        {/* Main Content Area */}
        <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-6">
          
          {/* Module 1: The Launchpad */}
          {activeTab === "launchpad" && (
            <div className="space-y-5 animate-in fade-in duration-300">
              
              {/* Launchpad Sub-Navigation Bar */}
              <div className="flex items-center space-x-2 bg-slate-900/60 p-1.5 rounded-2xl border border-slate-800 w-fit">
                <button
                  onClick={() => setLaunchpadSubTab("runway")}
                  className={`px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer flex items-center gap-1.5 ${
                    launchpadSubTab === "runway"
                      ? "bg-indigo-600 text-white shadow-lg shadow-indigo-600/30"
                      : "text-slate-400 hover:text-white"
                  }`}
                >
                  <Rocket className="w-3.5 h-3.5" />
                  <span>Time-to-Quit Countdown</span>
                </button>

                <button
                  onClick={() => setLaunchpadSubTab("mvp")}
                  className={`px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer flex items-center gap-1.5 ${
                    launchpadSubTab === "mvp"
                      ? "bg-indigo-600 text-white shadow-lg shadow-indigo-600/30"
                      : "text-slate-400 hover:text-white"
                  }`}
                >
                  <Layers className="w-3.5 h-3.5" />
                  <span>MVP Cost Optimizer</span>
                </button>

                <button
                  onClick={() => setLaunchpadSubTab("accelerator")}
                  className={`px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer flex items-center gap-1.5 ${
                    launchpadSubTab === "accelerator"
                      ? "bg-indigo-600 text-white shadow-lg shadow-indigo-600/30"
                      : "text-slate-400 hover:text-white"
                  }`}
                >
                  <Sparkles className="w-3.5 h-3.5 text-amber-400" />
                  <span>10x Side-Hustle Compressor</span>
                </button>
              </div>

              {launchpadSubTab === "runway" && <RunwayCalculator />}
              {launchpadSubTab === "mvp" && <MVPCostOptimizer />}
              {launchpadSubTab === "accelerator" && <IncomeAccelerator />}
            </div>
          )}

          {/* Module 2: The Scaling Engine */}
          {activeTab === "scaling" && (
            <div className="space-y-5 animate-in fade-in duration-300">
              
              {/* Scaling Sub-Navigation Bar */}
              <div className="flex items-center flex-wrap gap-2 bg-slate-900/60 p-1.5 rounded-2xl border border-slate-800 w-fit">
                <button
                  onClick={() => setScalingSubTab("ondc")}
                  className={`px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer flex items-center gap-1.5 ${
                    scalingSubTab === "ondc"
                      ? "bg-emerald-600 text-white shadow-lg shadow-emerald-600/30"
                      : "text-slate-400 hover:text-white"
                  }`}
                >
                  <ShoppingBag className="w-3.5 h-3.5" />
                  <span>ONDC Margin Simulator</span>
                </button>

                <button
                  onClick={() => setScalingSubTab("gem")}
                  className={`px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer flex items-center gap-1.5 ${
                    scalingSubTab === "gem"
                      ? "bg-indigo-600 text-white shadow-lg shadow-indigo-600/30"
                      : "text-slate-400 hover:text-white"
                  }`}
                >
                  <Building2 className="w-3.5 h-3.5" />
                  <span>GeM Govt Tenders</span>
                </button>

                <button
                  onClick={() => setScalingSubTab("india_ai")}
                  className={`px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer flex items-center gap-1.5 ${
                    scalingSubTab === "india_ai"
                      ? "bg-purple-600 text-white shadow-lg shadow-purple-600/30"
                      : "text-slate-400 hover:text-white"
                  }`}
                >
                  <Cpu className="w-3.5 h-3.5" />
                  <span>IndiaAI GPU Subsidy</span>
                </button>

                <button
                  onClick={() => setScalingSubTab("sisfs")}
                  className={`px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer flex items-center gap-1.5 ${
                    scalingSubTab === "sisfs"
                      ? "bg-emerald-600 text-white shadow-lg shadow-emerald-600/30"
                      : "text-slate-400 hover:text-white"
                  }`}
                >
                  <FileCheck className="w-3.5 h-3.5 text-amber-300" />
                  <span>1-Click SISFS Grant Generator</span>
                </button>
              </div>

              {scalingSubTab === "ondc" && <ONDCSimulator />}
              {scalingSubTab === "gem" && <GeMMatcher />}
              {scalingSubTab === "india_ai" && <IndiaAICalculator />}
              {scalingSubTab === "sisfs" && <SISFSGrantGenerator />}
            </div>
          )}

          {/* Module 3: AI Shark Tank Arena */}
          {activeTab === "sharktank" && (
            <div className="animate-in fade-in duration-300">
              <PitchArena />
            </div>
          )}

          {/* Module 4: VentureBot */}
          {activeTab === "venturebot" && (
            <div className="animate-in fade-in duration-300">
              <CoFounderChat />
            </div>
          )}

          {/* Module 5: The Inner Circle */}
          {activeTab === "innercircle" && (
            <div className="space-y-5 animate-in fade-in duration-300">
              
              {/* Inner Circle Sub-Navigation Bar */}
              <div className="flex items-center space-x-2 bg-slate-900/60 p-1.5 rounded-2xl border border-slate-800 w-fit">
                <button
                  onClick={() => setInnerCircleSubTab("blueprint")}
                  className={`px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer flex items-center gap-1.5 ${
                    innerCircleSubTab === "blueprint"
                      ? "bg-indigo-600 text-white shadow-lg shadow-indigo-600/30"
                      : "text-slate-400 hover:text-white"
                  }`}
                >
                  <FileText className="w-3.5 h-3.5" />
                  <span>1-Click Blueprint Studio</span>
                </button>

                <button
                  onClick={() => setInnerCircleSubTab("mentors")}
                  className={`px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer flex items-center gap-1.5 ${
                    innerCircleSubTab === "mentors"
                      ? "bg-indigo-600 text-white shadow-lg shadow-indigo-600/30"
                      : "text-slate-400 hover:text-white"
                  }`}
                >
                  <Users className="w-3.5 h-3.5" />
                  <span>Curated Mentor Directory</span>
                </button>
              </div>

              {innerCircleSubTab === "blueprint" && <BlueprintStudio />}
              {innerCircleSubTab === "mentors" && <MentorDirectory />}
            </div>
          )}

        </main>
      </div>

      {/* Footer */}
      <footer className="mt-12 border-t border-slate-800/80 bg-[#080c14] py-6 text-center text-xs text-slate-500">
        <div className="max-w-7xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-3">
          <div className="flex items-center space-x-2">
            <span className="font-bold text-slate-300">VENTURE</span>
            <span>— AI-Powered Startup Architect</span>
          </div>
          <div className="flex items-center space-x-4 text-[11px] text-slate-400">
            <span>DPIIT Section 80-IAC</span>
            <span>•</span>
            <span>ONDC Beckn Protocol</span>
            <span>•</span>
            <span>GeM Public Procurement</span>
            <span>•</span>
            <span>Startup India SISFS</span>
          </div>
          <p className="flex items-center gap-1 text-[11px]">
            Engineered with <Heart className="w-3 h-3 text-rose-500 fill-rose-500" /> for aspiring Indian builders.
          </p>
        </div>
      </footer>

    </div>
  );
}

export default function App() {
  return (
    <FounderProvider>
      <MainDashboard />
    </FounderProvider>
  );
}

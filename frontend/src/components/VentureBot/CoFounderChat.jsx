import React, { useState, useRef, useEffect } from "react";
import { useFounder } from "../../context/FounderContext";
import { chatVentureBot } from "../../services/api";
import { 
  Bot, 
  Send, 
  Sparkles, 
  User, 
  Loader2, 
  CheckCircle2, 
  ShieldCheck, 
  Wallet, 
  Calendar,
  Layers
} from "lucide-react";

export default function CoFounderChat() {
  const { 
    founderName, 
    monthlySalary, 
    monthlyExpenses, 
    liquidSavings, 
    bufferMonths, 
    startupIdea, 
    industry 
  } = useFounder();

  const [messages, setMessages] = useState([
    {
      role: "bot",
      text: `### 🤖 Hey ${founderName || "Aarav"}, I'm VentureBot!\n\nI'm your context-aware AI Co-Founder. I keep your **₹${monthlySalary.toLocaleString('en-IN')}/mo salary**, **₹${liquidSavings.toLocaleString('en-IN')} savings**, and **${startupIdea || "Venture"}** in active memory.\n\nWhat strategic decision are we tackling today?`,
      suggestions: [
        "Should I incorporate as Pvt Ltd or LLP for DPIIT recognition?",
        "How do I claim Section 80-IAC 3-year 100% tax holiday?",
        "Should I hire a full-time CTO or build with low-code freelancers?",
        "Generate a Competitor SWOT Radar for my space."
      ]
    }
  ]);
  const [inputMessage, setInputMessage] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isLoading]);

  const handleSendMessage = async (msgText) => {
    const textToSend = msgText || inputMessage;
    if (!textToSend.trim() || isLoading) return;

    const userMsg = { role: "user", text: textToSend };
    setMessages((prev) => [...prev, userMsg]);
    setInputMessage("");
    setIsLoading(true);

    try {
      const res = await chatVentureBot({
        message: textToSend,
        founder_context: {
          founder_name: founderName || "Aarav Sharma",
          monthly_salary: Number(monthlySalary),
          monthly_expenses: Number(monthlyExpenses),
          liquid_savings: Number(liquidSavings),
          buffer_months: Number(bufferMonths),
          startup_idea: startupIdea || "B2B SaaS",
          industry: industry || "Tech",
          tech_stack_choice: "low_code_ai",
          founder_skills: "Full-Stack Dev, AI/ML"
        },
        chat_history: messages.map((m) => ({ role: m.role, text: m.text }))
      });

      setMessages((prev) => [
        ...prev,
        {
          role: "bot",
          text: res.reply,
          suggestions: res.quick_suggestions || [],
          checklist: res.actionable_checklist || []
        }
      ]);
    } catch (err) {
      console.warn("Using fallback local venturebot response");
      setMessages((prev) => [
        ...prev,
        {
          role: "bot",
          text: `### ⚖️ **Pvt Ltd vs LLP Strategic Breakdown**\n\nFor your startup idea (**${startupIdea}**):\n\n1. **Choose Pvt Ltd if**:\n   - You want **DPIIT Recognition** to claim **Section 80-IAC (100% Tax Holiday)** and qualify for **SISFS ₹20L/₹50L grants**.\n   - You plan to issue ESOPs or raise angel equity.\n\n2. **Choose LLP if**:\n   - Bootstrapped with zero equity dilution and lower annual audit compliance.\n\n💡 **Recommendation**: Register a **Pvt Ltd via MCA SPICe+** to unlock GeM tender reservations and seed grants immediately.`,
          suggestions: [
            "How do I claim Section 80-IAC tax exemption?",
            "What is the MVP build cost using Low-Code/AI?",
            "How to pitch this on Shark Tank Arena?"
          ]
        }
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="glass-panel rounded-3xl p-6 sm:p-7 space-y-5 flex flex-col h-[760px]">
      
      {/* Header with Live Memory Pill */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-800 pb-4 shrink-0">
        <div>
          <div className="flex items-center space-x-2">
            <h3 className="text-lg font-bold text-white flex items-center gap-2">
              <Bot className="w-5 h-5 text-indigo-400" /> VentureBot: Context-Aware AI Co-Founder
            </h3>
            <span className="px-2 py-0.5 text-[10px] font-bold bg-indigo-500/10 text-indigo-300 border border-indigo-500/30 rounded-full flex items-center gap-1">
              <Sparkles className="w-2.5 h-2.5" /> Persistent Vitals Memory
            </span>
          </div>
          <p className="text-xs text-slate-400">
            Retains your salary, runway buffer, and Indian regulatory context across every strategic conversation.
          </p>
        </div>

        {/* Live Vitals Pill */}
        <div className="flex items-center space-x-2 text-[11px] bg-slate-900 px-3 py-1.5 rounded-xl border border-slate-800 font-mono text-slate-300">
          <Wallet className="w-3.5 h-3.5 text-indigo-400" />
          <span>₹{(monthlySalary/100000).toFixed(1)}L/mo</span>
          <span className="text-slate-600">•</span>
          <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
          <span>₹{(liquidSavings/100000).toFixed(1)}L Savings</span>
        </div>
      </div>

      {/* Messages Scroll Area */}
      <div className="flex-1 overflow-y-auto space-y-4 pr-2 no-scrollbar">
        {messages.map((m, idx) => {
          const isBot = m.role === "bot";
          return (
            <div
              key={idx}
              className={`flex items-start space-x-3 ${isBot ? "justify-start" : "justify-end"}`}
            >
              {isBot && (
                <div className="w-8 h-8 rounded-xl bg-indigo-600 flex items-center justify-center text-white shrink-0 shadow-md shadow-indigo-600/30 mt-1">
                  <Bot className="w-4 h-4" />
                </div>
              )}

              <div
                className={`max-w-2xl p-4 rounded-2xl text-xs sm:text-sm leading-relaxed space-y-2.5 ${
                  isBot
                    ? "bg-slate-900/90 border border-slate-800 text-slate-200"
                    : "bg-gradient-to-r from-indigo-600 to-indigo-700 text-white font-medium shadow-md shadow-indigo-600/20"
                }`}
              >
                <div className="whitespace-pre-line font-sans">
                  {m.text}
                </div>

                {/* Actionable Checklist if returned */}
                {m.checklist && m.checklist.length > 0 && (
                  <div className="p-3 rounded-xl bg-slate-950/80 border border-slate-800 space-y-1.5 pt-2 mt-2">
                    <span className="text-[10px] uppercase font-bold text-emerald-400 tracking-wider">
                      Immediate Action Checklist
                    </span>
                    {m.checklist.map((c, i) => (
                      <div key={i} className="flex items-center gap-2 text-xs text-slate-300">
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                        <span>{c}</span>
                      </div>
                    ))}
                  </div>
                )}

                {/* Quick Follow-up Suggestion Chips */}
                {m.suggestions && m.suggestions.length > 0 && (
                  <div className="pt-2 flex flex-wrap gap-1.5">
                    {m.suggestions.map((s, i) => (
                      <button
                        key={i}
                        type="button"
                        onClick={() => handleSendMessage(s)}
                        className="px-2.5 py-1 rounded-lg bg-slate-950 hover:bg-slate-800 text-indigo-300 text-[11px] font-medium border border-indigo-500/20 transition-all cursor-pointer text-left"
                      >
                        {s}
                      </button>
                    ))}
                  </div>
                )}
              </div>

              {!isBot && (
                <div className="w-8 h-8 rounded-xl bg-slate-800 flex items-center justify-center text-slate-300 shrink-0 mt-1">
                  <User className="w-4 h-4" />
                </div>
              )}
            </div>
          );
        })}

        {isLoading && (
          <div className="flex items-center space-x-3">
            <div className="w-8 h-8 rounded-xl bg-indigo-600 flex items-center justify-center text-white shrink-0">
              <Bot className="w-4 h-4" />
            </div>
            <div className="p-3 rounded-2xl bg-slate-900 border border-slate-800 flex items-center space-x-2 text-xs text-slate-400">
              <Loader2 className="w-4 h-4 animate-spin text-indigo-400" />
              <span>VentureBot is synthesizing Indian startup strategy...</span>
            </div>
          </div>
        )}

        <div ref={messagesEndRef} />
      </div>

      {/* Input Box */}
      <form
        onSubmit={(e) => {
          e.preventDefault();
          handleSendMessage();
        }}
        className="shrink-0 pt-2 flex items-center space-x-2"
      >
        <input
          type="text"
          value={inputMessage}
          onChange={(e) => setInputMessage(e.target.value)}
          placeholder="Ask about Pvt Ltd vs LLP, Section 80-IAC, hiring vs agency, pricing, or pivots..."
          className="flex-1 p-3.5 rounded-2xl bg-slate-950 border border-slate-800 text-xs sm:text-sm text-slate-100 placeholder-slate-500 focus:outline-none focus:border-indigo-500 transition-all"
        />
        <button
          type="submit"
          disabled={!inputMessage.trim() || isLoading}
          className="p-3.5 rounded-2xl bg-indigo-600 hover:bg-indigo-500 text-white shadow-lg shadow-indigo-600/30 transition-all cursor-pointer disabled:opacity-50"
        >
          <Send className="w-4 h-4" />
        </button>
      </form>

    </div>
  );
}

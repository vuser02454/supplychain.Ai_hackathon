import React, { useState, useEffect, useRef } from "react";
import { Volume2, VolumeX, Play, Pause, RotateCcw, Sparkles } from "lucide-react";

export default function AudioVisualizer({ 
  textToSpeak, 
  sharkId = "hawk",
  sharkName = "The Unit-Economics Hawk",
  voiceSettings = { pitch: 0.9, rate: 1.1 } 
}) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [supported, setSupported] = useState(true);
  const synthRef = useRef(null);
  const utteranceRef = useRef(null);

  useEffect(() => {
    if (typeof window !== "undefined" && "speechSynthesis" in window) {
      synthRef.current = window.speechSynthesis;
    } else {
      setSupported(false);
    }

    return () => {
      if (synthRef.current) {
        synthRef.current.cancel();
      }
    };
  }, []);

  const handlePlay = () => {
    if (!synthRef.current || !textToSpeak) return;

    if (isPaused) {
      synthRef.current.resume();
      setIsPaused(false);
      setIsPlaying(true);
      return;
    }

    synthRef.current.cancel(); // Stop any ongoing speech

    const utterance = new SpeechSynthesisUtterance(textToSpeak);
    utteranceRef.current = utterance;

    // Apply shark-specific voice settings
    utterance.pitch = voiceSettings.pitch || (sharkId === "hawk" ? 0.85 : sharkId === "brand_king" ? 1.15 : 0.95);
    utterance.rate = voiceSettings.rate || (sharkId === "hawk" ? 1.15 : sharkId === "deeptech_scaler" ? 0.95 : 1.05);

    // Try finding Indian English or Hindi voice
    const voices = synthRef.current.getVoices();
    const indVoice = voices.find(v => v.lang.includes("IN") || v.name.includes("India") || v.name.includes("Hindi"));
    if (indVoice) {
      utterance.voice = indVoice;
    }

    utterance.onstart = () => {
      setIsPlaying(true);
      setIsPaused(false);
    };

    utterance.onend = () => {
      setIsPlaying(false);
      setIsPaused(false);
    };

    utterance.onerror = () => {
      setIsPlaying(false);
      setIsPaused(false);
    };

    synthRef.current.speak(utterance);
  };

  const handlePause = () => {
    if (synthRef.current && isPlaying) {
      synthRef.current.pause();
      setIsPaused(true);
      setIsPlaying(false);
    }
  };

  const handleStop = () => {
    if (synthRef.current) {
      synthRef.current.cancel();
      setIsPlaying(false);
      setIsPaused(false);
    }
  };

  if (!supported) {
    return (
      <div className="text-xs text-amber-400/80 italic">
        Web Speech API is not supported in this browser.
      </div>
    );
  }

  return (
    <div className="flex flex-col sm:flex-row items-center justify-between gap-4 p-4 rounded-2xl bg-gradient-to-r from-slate-900/90 via-indigo-950/40 to-slate-900/90 border border-indigo-500/20 shadow-xl">
      
      {/* Left: Speaker Identity & Live Equalizer */}
      <div className="flex items-center space-x-3.5 w-full sm:w-auto">
        <div className={`w-11 h-11 rounded-xl flex items-center justify-center transition-all ${
          isPlaying 
            ? "bg-indigo-500 text-white shadow-lg shadow-indigo-500/50 scale-105" 
            : "bg-slate-800 text-slate-400"
        }`}>
          {isPlaying ? <Volume2 className="w-5 h-5 animate-pulse" /> : <VolumeX className="w-5 h-5" />}
        </div>
        
        <div>
          <div className="flex items-center space-x-2">
            <span className="text-xs font-semibold text-indigo-300 uppercase tracking-wider flex items-center gap-1">
              <Sparkles className="w-3 h-3 text-amber-400" /> Voice Synthesis Engine
            </span>
            {isPlaying && (
              <span className="text-[10px] bg-rose-500/20 text-rose-300 px-2 py-0.5 rounded-full border border-rose-500/30 font-bold animate-pulse">
                LIVE AUDIO
              </span>
            )}
          </div>
          <p className="text-sm font-bold text-white tracking-tight">
            {sharkName}
          </p>
        </div>
      </div>

      {/* Center: Dynamic Animated Equalizer Wave Bars */}
      <div className="flex items-center space-x-1.5 h-8 px-4 py-1 bg-slate-950/60 rounded-xl border border-slate-800">
        <div className={`w-1 rounded-full bg-indigo-400 transition-all ${isPlaying ? "eq-bar-1" : "h-1.5 opacity-40"}`} />
        <div className={`w-1 rounded-full bg-cyan-400 transition-all ${isPlaying ? "eq-bar-2" : "h-2.5 opacity-40"}`} />
        <div className={`w-1 rounded-full bg-emerald-400 transition-all ${isPlaying ? "eq-bar-3" : "h-1 opacity-40"}`} />
        <div className={`w-1 rounded-full bg-amber-400 transition-all ${isPlaying ? "eq-bar-4" : "h-3 opacity-40"}`} />
        <div className={`w-1 rounded-full bg-rose-400 transition-all ${isPlaying ? "eq-bar-5" : "h-2 opacity-40"}`} />
        <div className={`w-1 rounded-full bg-purple-400 transition-all ${isPlaying ? "eq-bar-6" : "h-1.5 opacity-40"}`} />
        <div className={`w-1 rounded-full bg-indigo-400 transition-all ${isPlaying ? "eq-bar-2" : "h-2.5 opacity-40"}`} />
        <div className={`w-1 rounded-full bg-emerald-400 transition-all ${isPlaying ? "eq-bar-4" : "h-1 opacity-40"}`} />
      </div>

      {/* Right: Audio Controls */}
      <div className="flex items-center space-x-2">
        {!isPlaying ? (
          <button
            onClick={handlePlay}
            className="flex items-center space-x-2 px-4 py-2 rounded-xl bg-gradient-to-r from-indigo-600 to-indigo-500 hover:from-indigo-500 hover:to-indigo-400 text-white text-xs font-bold shadow-lg shadow-indigo-600/30 transition-all cursor-pointer"
          >
            <Play className="w-3.5 h-3.5 fill-current" />
            <span>Listen to Shark Roast</span>
          </button>
        ) : (
          <button
            onClick={handlePause}
            className="flex items-center space-x-1.5 px-3 py-2 rounded-xl bg-amber-600 hover:bg-amber-500 text-white text-xs font-bold transition-all cursor-pointer"
          >
            <Pause className="w-3.5 h-3.5 fill-current" />
            <span>Pause</span>
          </button>
        )}

        <button
          onClick={handleStop}
          title="Stop Audio"
          className="p-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white transition-all cursor-pointer"
        >
          <RotateCcw className="w-3.5 h-3.5" />
        </button>
      </div>

    </div>
  );
}

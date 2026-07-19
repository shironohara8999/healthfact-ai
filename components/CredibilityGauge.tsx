import React from "react";

interface CredibilityGaugeProps {
  score: number;
  verdict: "Higher Credibility" | "Needs Caution" | "High Misinformation Risk";
  safetyRisk: "Low" | "Moderate" | "High";
}

export function CredibilityGauge({ score, verdict, safetyRisk }: CredibilityGaugeProps) {
  const getColorScheme = () => {
    switch (verdict) {
      case "Higher Credibility":
        return {
          stroke: "stroke-emerald-500",
          text: "text-emerald-400",
          bg: "bg-emerald-500/10",
          border: "border-emerald-500/20",
          label: "Higher Credibility",
        };
      case "Needs Caution":
        return {
          stroke: "stroke-amber-500",
          text: "text-amber-400",
          bg: "bg-amber-500/10",
          border: "border-amber-500/20",
          label: "Needs Caution",
        };
      case "High Misinformation Risk":
        return {
          stroke: "stroke-rose-500",
          text: "text-rose-400",
          bg: "bg-rose-500/10",
          border: "border-rose-500/20",
          label: "High Misinformation Risk",
        };
      default:
        return {
          stroke: "stroke-slate-500",
          text: "text-slate-400",
          bg: "bg-slate-500/10",
          border: "border-slate-500/20",
          label: "Unknown",
        };
    }
  };

  const scheme = getColorScheme();
  
  // SVG circle calculations
  const radius = 58;
  const circumference = 2 * Math.PI * radius;
  // Make sure score bounds are correct
  const safeScore = Math.min(100, Math.max(0, score));
  const strokeDashoffset = circumference - (safeScore / 100) * circumference;

  const getSafetyColor = (risk: string) => {
    switch (risk) {
      case "Low": return "text-emerald-400 bg-emerald-500/10 border-emerald-500/20";
      case "Moderate": return "text-amber-400 bg-amber-500/10 border-amber-500/20";
      case "High": return "text-rose-400 bg-rose-500/10 border-rose-500/20";
      default: return "text-slate-400 bg-slate-500/10 border-slate-500/20";
    }
  };

  return (
    <div className="flex flex-col items-center justify-center p-6 bg-slate-900/60 backdrop-blur-md rounded-2xl border border-slate-800 shadow-xl w-full h-full">
      <h3 className="text-slate-400 text-xs font-bold tracking-widest uppercase mb-6">CREDIBILITY INDEX</h3>
      
      <div className="relative flex items-center justify-center w-44 h-44">
        {/* Background Track */}
        <svg className="w-full h-full transform -rotate-90">
          <circle
            cx="88"
            cy="88"
            r={radius}
            className="stroke-slate-800 fill-none"
            strokeWidth="11"
          />
          {/* Animated Foreground Fill */}
          <circle
            cx="88"
            cy="88"
            r={radius}
            className={`${scheme.stroke} fill-none transition-all duration-1000 ease-out`}
            strokeWidth="11"
            strokeDasharray={circumference}
            strokeDashoffset={strokeDashoffset}
            strokeLinecap="round"
          />
        </svg>
        {/* Core Center Info */}
        <div className="absolute flex flex-col items-center justify-center text-center">
          <span className="text-5xl font-black text-white tracking-tight">{safeScore}</span>
          <span className="text-[10px] text-slate-500 font-bold uppercase tracking-wider mt-0.5">SCORE</span>
        </div>
      </div>

      <div className="mt-6 flex flex-col items-center gap-3 w-full text-center">
        <span className={`inline-flex items-center px-4 py-1.5 rounded-full text-sm font-bold border ${scheme.bg} ${scheme.text} ${scheme.border}`}>
          {scheme.label}
        </span>
        <div className="text-xs text-slate-400 flex items-center gap-2 justify-center mt-1">
          <span>Safety Guidance Risk:</span>
          <span className={`px-2 py-0.5 rounded text-[11px] font-bold border ${getSafetyColor(safetyRisk)}`}>
            {safetyRisk} Risk
          </span>
        </div>
      </div>
    </div>
  );
}

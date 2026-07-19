import React from "react";
import { CheckCircle2, AlertTriangle, HelpCircle, ShieldAlert } from "lucide-react";
import { Claim } from "@/lib/schema";

interface ClaimsAnalysisProps {
  claims: Claim[];
}

export function ClaimsAnalysis({ claims }: ClaimsAnalysisProps) {
  if (!claims || claims.length === 0) {
    return (
      <div className="p-6 bg-slate-900/40 rounded-xl border border-slate-800 text-center">
        <p className="text-slate-400 text-sm">No health or medical claims were identified in this content.</p>
      </div>
    );
  }

  const getAssessmentStyle = (assessment: string) => {
    switch (assessment) {
      case "Supported/Reasonable":
        return {
          icon: <CheckCircle2 className="w-5 h-5 text-emerald-400" />,
          badge: "text-emerald-400 bg-emerald-500/10 border-emerald-500/20",
          border: "border-emerald-500/20 hover:border-emerald-500/40",
          glow: "shadow-emerald-950/20",
          title: "Supported / Reasonable",
        };
      case "Uncertain":
        return {
          icon: <HelpCircle className="w-5 h-5 text-amber-400" />,
          badge: "text-amber-400 bg-amber-500/10 border-amber-500/20",
          border: "border-amber-500/20 hover:border-amber-500/40",
          glow: "shadow-amber-950/20",
          title: "Uncertain",
        };
      case "Potentially Misleading":
        return {
          icon: <ShieldAlert className="w-5 h-5 text-rose-400" />,
          badge: "text-rose-400 bg-rose-500/10 border-rose-500/20",
          border: "border-rose-500/20 hover:border-rose-500/40",
          glow: "shadow-rose-950/20",
          title: "Potentially Misleading",
        };
      default:
        return {
          icon: <HelpCircle className="w-5 h-5 text-slate-400" />,
          badge: "text-slate-400 bg-slate-500/10 border-slate-500/20",
          border: "border-slate-800 hover:border-slate-700",
          glow: "shadow-transparent",
          title: "Unassessed",
        };
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-bold text-white tracking-tight flex items-center gap-2">
          <span>Claim-Level Analysis</span>
          <span className="text-xs font-semibold px-2 py-0.5 rounded-full bg-slate-800 text-slate-400 border border-slate-700">
            {claims.length} {claims.length === 1 ? "claim" : "claims"} detected
          </span>
        </h3>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        {claims.map((item, idx) => {
          const style = getAssessmentStyle(item.assessment);
          return (
            <div
              key={idx}
              className={`flex flex-col justify-between p-5 bg-slate-900/40 rounded-xl border ${style.border} transition-all duration-300 shadow-lg ${style.glow} hover:shadow-xl`}
            >
              <div>
                <div className="flex items-start justify-between gap-4 mb-3">
                  <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-bold border ${style.badge}`}>
                    {style.icon}
                    {style.title}
                  </span>
                  
                  <div className="text-right">
                    <span className="text-[10px] text-slate-500 font-bold block uppercase tracking-wider">AI Confidence</span>
                    <span className="text-xs font-black text-white">{item.confidence}%</span>
                  </div>
                </div>

                {/* Claim Statement */}
                <blockquote className="border-l-2 border-slate-700 pl-3 py-1 text-sm font-semibold text-slate-200 italic mb-4 leading-relaxed">
                  &ldquo;{item.claim}&rdquo;
                </blockquote>
              </div>

              {/* Assessment Explanation */}
              <div className="mt-2 bg-slate-950/60 p-3 rounded-lg border border-slate-800/80">
                <span className="text-[10px] text-slate-500 font-bold block uppercase tracking-widest mb-1">Analysis & Reasoning</span>
                <p className="text-xs text-slate-300 leading-relaxed font-medium">{item.reason}</p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

import React from "react";
import { Info, HelpCircle, ShieldAlert, BookOpen } from "lucide-react";

export function LimitationsPanel() {
  return (
    <div className="bg-slate-900/40 rounded-2xl border border-slate-800 p-6 shadow-lg">
      <div className="flex items-start gap-3.5 mb-5">
        <div className="p-2 bg-blue-500/10 rounded-lg border border-blue-500/20 text-blue-400 shrink-0">
          <Info className="w-5 h-5" />
        </div>
        <div>
          <h3 className="text-md font-bold text-white tracking-tight">AI Analysis & Verification Limitations</h3>
          <p className="text-xs text-slate-400 mt-1 leading-relaxed">
            Transparency is key to healthcare communication. Here is how HealthFact AI analyzes content and what it cannot do.
          </p>
        </div>
      </div>

      <div className="grid gap-5 md:grid-cols-3">
        {/* Capability 1 */}
        <div className="bg-slate-950/60 p-4 rounded-xl border border-slate-850">
          <div className="flex items-center gap-2 text-xs font-bold text-slate-200 mb-2">
            <HelpCircle className="w-4 h-4 text-blue-400" />
            <span>What We Analyze</span>
          </div>
          <p className="text-[11px] text-slate-400 leading-relaxed">
            Our AI model scans text for linguistic credibility flags (miracle cure language, conspiracy framing, exaggerated certainty), checks for citations, and evaluates formatting structure and logic.
          </p>
        </div>

        {/* Capability 2 */}
        <div className="bg-slate-950/60 p-4 rounded-xl border border-slate-850">
          <div className="flex items-center gap-2 text-xs font-bold text-slate-200 mb-2">
            <ShieldAlert className="w-4 h-4 text-amber-500" />
            <span>What We Cannot Do</span>
          </div>
          <p className="text-[11px] text-slate-400 leading-relaxed">
            This tool does NOT cross-reference claims against live medical databases, clinical trials, or WHO registries. It measures credibility indicators in the text structure, not absolute medical factuality.
          </p>
        </div>

        {/* Capability 3 */}
        <div className="bg-slate-950/60 p-4 rounded-xl border border-slate-850">
          <div className="flex items-center gap-2 text-xs font-bold text-slate-200 mb-2">
            <BookOpen className="w-4 h-4 text-emerald-400" />
            <span>Authoritative Sources</span>
          </div>
          <p className="text-[11px] text-slate-400 leading-relaxed">
            Always verify health claims on peer-reviewed portals like PubMed, CDC, WHO, and NIH. Never use AI analyses to self-diagnose or alter any physician-recommended medical treatment.
          </p>
        </div>
      </div>

      {/* Explicit Disclaimer Block */}
      <div className="mt-5 p-3.5 bg-rose-500/5 border border-rose-500/10 rounded-lg text-center">
        <p className="text-[10px] text-rose-300 font-bold uppercase tracking-wider">
          ⚠️ Medical Disclaimer
        </p>
        <p className="text-[11px] text-rose-200/70 mt-1 leading-relaxed max-w-3xl mx-auto font-medium">
          HealthFact AI is an educational tool analyzing the writing style, source citation structure, and safety indicators of health text. It does not provide medical diagnoses, treatment recommendations, or clinical advice. Consult a licensed physician for healthcare concerns.
        </p>
      </div>
    </div>
  );
}

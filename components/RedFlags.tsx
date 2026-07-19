import React from "react";
import { AlertOctagon, CheckCircle2 } from "lucide-react";
import { RedFlag } from "@/lib/schema";

interface RedFlagsProps {
  flags: RedFlag[];
  positiveSignals: string[];
}

export function RedFlags({ flags, positiveSignals }: RedFlagsProps) {
  const getSeverityStyle = (severity: string) => {
    switch (severity) {
      case "High":
        return "text-rose-400 bg-rose-500/10 border-rose-500/20";
      case "Medium":
        return "text-amber-400 bg-amber-500/10 border-amber-500/20";
      case "Low":
        return "text-blue-400 bg-blue-500/10 border-blue-500/20";
      default:
        return "text-slate-400 bg-slate-500/10 border-slate-500/20";
    }
  };

  return (
    <div className="grid gap-6 md:grid-cols-2">
      {/* Red Flags & Warnings */}
      <div className="p-6 bg-slate-900/40 rounded-xl border border-slate-800 shadow-md">
        <h3 className="text-md font-bold text-white tracking-tight flex items-center gap-2 mb-4">
          <AlertOctagon className="w-5 h-5 text-rose-500" />
          <span>Red Flags & Manipulation Risks</span>
        </h3>

        {flags.length === 0 ? (
          <div className="p-4 bg-emerald-500/5 rounded-lg border border-emerald-500/10 text-center">
            <p className="text-emerald-400 text-xs font-semibold">No critical red flags or manipulative language detected.</p>
          </div>
        ) : (
          <div className="space-y-3">
            {flags.map((item, idx) => (
              <div
                key={idx}
                className="p-4 bg-slate-950/60 rounded-lg border border-slate-850 hover:border-slate-800 transition"
              >
                <div className="flex items-center justify-between gap-3 mb-1.5">
                  <h4 className="text-sm font-bold text-slate-100">{item.title}</h4>
                  <span className={`text-[10px] font-bold px-2 py-0.5 rounded border uppercase ${getSeverityStyle(item.severity)}`}>
                    {item.severity} Risk
                  </span>
                </div>
                <p className="text-xs text-slate-400 leading-relaxed font-medium">{item.explanation}</p>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Positive Signals */}
      <div className="p-6 bg-slate-900/40 rounded-xl border border-slate-800 shadow-md">
        <h3 className="text-md font-bold text-white tracking-tight flex items-center gap-2 mb-4">
          <CheckCircle2 className="w-5 h-5 text-emerald-500" />
          <span>Observed Positive Signals</span>
        </h3>

        {positiveSignals.length === 0 ? (
          <div className="p-4 bg-slate-950/40 rounded-lg border border-slate-850 text-center">
            <p className="text-slate-500 text-xs font-medium">No notable credibility-boosting signals detected in the text.</p>
          </div>
        ) : (
          <ul className="space-y-2.5">
            {positiveSignals.map((signal, idx) => (
              <li
                key={idx}
                className="flex items-start gap-2.5 text-xs text-slate-300 font-medium bg-slate-950/40 p-3 rounded-lg border border-slate-850/80"
              >
                <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                <span className="leading-relaxed">{signal}</span>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}

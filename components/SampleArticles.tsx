import React from "react";
import { AlertOctagon, ShieldCheck } from "lucide-react";

export interface SampleArticle {
  title: string;
  description: string;
  type: "suspicious" | "credible";
  text: string;
}

export const SAMPLE_ARTICLES: SampleArticle[] = [
  {
    title: "Suspicious Miracle-Cure Article",
    description: "Contains obvious unsupported claims, conspiracy framing, and commercial bias.",
    type: "suspicious",
    text: `The Ancient Amazonian Root that Doctors Want Banned: Diabetes Cured in Just 7 Days!

Have you ever wondered why big pharma doesn't want you to cure your diabetes? They make billions of dollars keeping you sick on insulin. But an ancient Amazonian herbal root has recently been discovered that reverses type 2 diabetes permanently in just seven days!

A miracle scientist, who has been chased out of the country by medical boards, discovered that chewing this root reactivates your pancreas cells instantly. Over 10,000 patients have used it to throw away their testing kits and injections.

"I was taking 4 shots of insulin a day," says John S. from Ohio. "Within one week of using this ancient root extract, my blood sugar is a perfect 80 and I can eat cake again. Doctors told me diabetes was incurable, but they lied!"

Act now because supply is extremely limited, and the medical establishment is trying to shut down our secret farm. Order your bottle of DiaRoot Cure today for only $99.99 and cure your diabetes forever!`,
  },
  {
    title: "Credible Clinical Review Sample",
    description: "Contains cautious language, references clinical studies, and states clear limitations.",
    type: "credible",
    text: `A Systematic Review of Cinnamon Supplementation in Type 2 Diabetes Management

Recent interest in dietary supplements for metabolic health has led researchers to investigate the potential effects of cinnamon (Cinnamomum cassia) on blood glucose regulation. A meta-analysis published in the Journal of Clinical Nutrition examined the outcomes of ten randomized controlled trials (RCTs) involving a total of 543 patients with type 2 diabetes.

The findings suggest that daily supplementation of cinnamon, ranging from 1g to 6g, is associated with a modest but statistically significant reduction in fasting blood glucose levels (mean reduction of 18.6 mg/dL). However, researchers did not observe a significant long-term change in Glycated Hemoglobin (HbA1c) levels across the sample populations.

Dr. Elena Rostova, an endocrinologist at Metro Health, notes: "While cinnamon shows promising insulin-sensitizing properties in vitro, clinical outcomes in human trials remain variable. It should be viewed as a complementary dietary option rather than a replacement for standard pharmacological therapies, such as metformin or insulin."

The study highlights that further long-term clinical trials are necessary to verify efficacy, determine optimal dosing guidelines, and assess potential liver toxicity associated with coumarin content in cassia cinnamon. Individuals considering dietary changes should consult their healthcare provider.`,
  },
];

interface SampleArticlesProps {
  onSelect: (text: string) => void;
}

export function SampleArticles({ onSelect }: SampleArticlesProps) {
  return (
    <div className="space-y-4">
      <h3 className="text-xs font-bold text-slate-400 uppercase tracking-widest text-center">
        ⚡ Instantly Demo with Sample Articles
      </h3>
      
      <div className="grid gap-4 sm:grid-cols-2">
        {SAMPLE_ARTICLES.map((article, idx) => (
          <button
            key={idx}
            onClick={() => onSelect(article.text)}
            type="button"
            className="flex flex-col text-left p-4 rounded-xl border border-slate-800 bg-slate-900/30 hover:bg-slate-900/60 hover:border-slate-700 hover:scale-[1.01] transition-all duration-200 group focus:outline-none focus:ring-2 focus:ring-blue-500/50"
          >
            <div className="flex items-center gap-2 mb-2">
              {article.type === "suspicious" ? (
                <span className="p-1 rounded bg-rose-500/10 border border-rose-500/20 text-rose-400 text-xs">
                  <AlertOctagon className="w-4 h-4" />
                </span>
              ) : (
                <span className="p-1 rounded bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs">
                  <ShieldCheck className="w-4 h-4" />
                </span>
              )}
              <span className="text-sm font-bold text-slate-200 group-hover:text-white transition">
                {article.title}
              </span>
            </div>
            
            <p className="text-xs text-slate-400 leading-relaxed font-medium flex-grow">
              {article.description}
            </p>
            
            <span className="mt-3 text-[10px] text-blue-400 font-bold uppercase tracking-wider group-hover:underline">
              Load Into Input →
            </span>
          </button>
        ))}
      </div>
    </div>
  );
}

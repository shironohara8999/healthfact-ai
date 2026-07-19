"use client";

import React, { useState, useEffect } from "react";
import { 
  FileText, 
  Link2, 
  Loader2, 
  RefreshCw, 
  FileSearch, 
  ShieldAlert, 
  CheckCircle,
  HelpCircle,
  AlertTriangle,
  ArrowRight,
  TrendingDown,
  Info
} from "lucide-react";
import { CredibilityGauge } from "@/components/CredibilityGauge";
import { ClaimsAnalysis } from "@/components/ClaimsAnalysis";
import { RedFlags } from "@/components/RedFlags";
import { LimitationsPanel } from "@/components/LimitationsPanel";
import { SampleArticles } from "@/components/SampleArticles";
import { AnalysisResult } from "@/lib/schema";

const LOADING_STEPS = [
  "Reading article content...",
  "Extracting health and medical claims...",
  "Evaluating quality of evidence and citations...",
  "Detecting red flags and manipulative language...",
  "Compiling credibility index report..."
];

export default function Home() {
  const [activeTab, setActiveTab] = useState<"text" | "url">("text");
  const [inputText, setInputText] = useState("");
  const [inputUrl, setInputUrl] = useState("");
  
  // Loading state
  const [loading, setLoading] = useState(false);
  const [loadingStep, setLoadingStep] = useState(0);
  
  // Response states
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<AnalysisResult | null>(null);
  const [source, setSource] = useState<{ url: string; title: string } | null>(null);

  // Loading steps animation
  useEffect(() => {
    let intervalId: NodeJS.Timeout;
    if (loading) {
      intervalId = setInterval(() => {
        setLoadingStep((prev) => {
          if (prev < LOADING_STEPS.length - 1) {
            return prev + 1;
          }
          return prev;
        });
      }, 1000);
    } else {
      setLoadingStep(0);
    }
    return () => clearInterval(intervalId);
  }, [loading]);

  const handleSelectSample = (text: string) => {
    setActiveTab("text");
    setInputText(text);
    // Scroll down to the input area
    const inputArea = document.getElementById("analyzer-input-area");
    if (inputArea) {
      inputArea.scrollIntoView({ behavior: "smooth" });
    }
  };

  const handleAnalyze = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setResult(null);
    setSource(null);

    const payload: { text?: string; url?: string } = {};
    if (activeTab === "text") {
      const trimmedText = inputText.trim();
      if (!trimmedText) {
        setError("Please paste some health article text first.");
        setLoading(false);
        return;
      }
      if (trimmedText.length < 50) {
        setError("The provided text is too short. Please paste at least 50 characters of content.");
        setLoading(false);
        return;
      }
      payload.text = trimmedText;
    } else {
      const trimmedUrl = inputUrl.trim();
      if (!trimmedUrl) {
        setError("Please enter a valid URL.");
        setLoading(false);
        return;
      }
      if (!/^https?:\/\//i.test(trimmedUrl)) {
        setError("Invalid URL format. Please make sure to include http:// or https://");
        setLoading(false);
        return;
      }
      payload.url = trimmedUrl;
    }

    try {
      const res = await fetch("/api/analyze", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      });

      const data = await res.json();

      if (!res.ok || !data.success) {
        setError(data.error || "Failed to analyze content.");
        setLoading(false);
        return;
      }

      setResult(data.data);
      if (data.source) {
        setSource(data.source);
      }
    } catch (err: any) {
      console.error("Analysis request failed:", err);
      setError(err.message || "Something went wrong during analysis.");
    } finally {
      setLoading(false);
    }
  };

  const handleReset = () => {
    setResult(null);
    setError(null);
    setSource(null);
    setInputText("");
    setInputUrl("");
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-16">
      
      {/* 1. HERO SECTION */}
      <section className="text-center space-y-6 max-w-4xl mx-auto">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-500/10 border border-blue-500/20 text-xs font-semibold text-blue-400">
          <ShieldAlert className="w-3.5 h-3.5" />
          Evaluate Online Medical Claims and Health News Credibility
        </div>
        
        <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight text-white leading-none">
          Don't Trust Every <br className="hidden sm:inline" />
          <span className="bg-gradient-to-r from-blue-400 via-indigo-400 to-purple-400 bg-clip-text text-transparent">
            Health Claim
          </span>{" "}
          You Read.
        </h1>
        
        <p className="text-md sm:text-lg text-slate-400 max-w-2xl mx-auto leading-relaxed">
          HealthFact AI evaluates online health articles and public URLs for credibility signals, unsupported claims, misleading language, evidence quality, and safety risks.
        </p>
      </section>

      {/* 2. DEMO SAMPLE SECTION */}
      {!result && !loading && (
        <section className="max-w-4xl mx-auto p-1 bg-gradient-to-r from-slate-900 via-slate-800 to-slate-900 rounded-2xl">
          <div className="bg-slate-950 p-6 rounded-[14px]">
            <SampleArticles onSelect={handleSelectSample} />
          </div>
        </section>
      )}

      {/* 3. INPUT AREA */}
      {!result && !loading && (
        <section id="analyzer-input-area" className="max-w-4xl mx-auto bg-slate-900/40 rounded-2xl border border-slate-800 shadow-xl overflow-hidden">
          {/* Tabs */}
          <div className="flex border-b border-slate-800 bg-slate-900/20">
            <button
              id="tab-text"
              onClick={() => { setActiveTab("text"); setError(null); }}
              className={`flex-1 flex items-center justify-center gap-2 py-4 text-sm font-bold border-b-2 transition-all ${
                activeTab === "text"
                  ? "border-blue-500 text-white bg-slate-900/40"
                  : "border-transparent text-slate-400 hover:text-slate-200"
              }`}
            >
              <FileText className="w-4 h-4" />
              Paste Article Text
            </button>
            <button
              id="tab-url"
              onClick={() => { setActiveTab("url"); setError(null); }}
              className={`flex-1 flex items-center justify-center gap-2 py-4 text-sm font-bold border-b-2 transition-all ${
                activeTab === "url"
                  ? "border-blue-500 text-white bg-slate-900/40"
                  : "border-transparent text-slate-400 hover:text-slate-200"
              }`}
            >
              <Link2 className="w-4 h-4" />
              Analyze Health URL
            </button>
          </div>

          <form onSubmit={handleAnalyze} className="p-6 space-y-6">
            {activeTab === "text" ? (
              <div className="space-y-2">
                <label htmlFor="text-input" className="block text-xs font-bold text-slate-400 uppercase tracking-wider">
                  Health Article Content
                </label>
                <textarea
                  id="text-input"
                  rows={8}
                  value={inputText}
                  onChange={(e) => setInputText(e.target.value)}
                  placeholder="Paste the full article content here. For best results, paste at least two paragraphs detailing health claims..."
                  className="w-full bg-slate-950/60 border border-slate-800 focus:border-blue-500/80 rounded-xl p-4 text-sm text-slate-200 placeholder-slate-600 focus:outline-none focus:ring-1 focus:ring-blue-500/50 transition-all font-medium resize-y"
                />
              </div>
            ) : (
              <div className="space-y-2">
                <label htmlFor="url-input" className="block text-xs font-bold text-slate-400 uppercase tracking-wider">
                  Health Webpage Link
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-500">
                    <Link2 className="w-5 h-5" />
                  </div>
                  <input
                    id="url-input"
                    type="url"
                    value={inputUrl}
                    onChange={(e) => setInputUrl(e.target.value)}
                    placeholder="https://example.com/health-article-to-check"
                    className="w-full bg-slate-950/60 border border-slate-800 focus:border-blue-500/80 rounded-xl py-3.5 pl-10 pr-4 text-sm text-slate-200 placeholder-slate-600 focus:outline-none focus:ring-1 focus:ring-blue-500/50 transition-all font-medium"
                  />
                </div>
                <p className="text-[11px] text-slate-500 leading-relaxed">
                  Note: Crawling is done server-side. Paywalled websites or heavy JavaScript-rendered blogs may not load. If crawling fails, please use the "Paste Article" option.
                </p>
              </div>
            )}

            {error && (
              <div className="p-4 bg-rose-500/5 border border-rose-500/10 rounded-xl flex items-start gap-3 text-rose-400">
                <ShieldAlert className="w-5 h-5 shrink-0 mt-0.5" />
                <span className="text-xs font-semibold leading-relaxed">{error}</span>
              </div>
            )}

            <button
              id="btn-analyze"
              type="submit"
              className="w-full py-4 px-6 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 font-bold text-white text-sm tracking-wide shadow-lg shadow-blue-500/10 hover:shadow-blue-500/20 active:scale-[0.99] transition duration-200"
            >
              Analyze Credibility & Safety Risks
            </button>
          </form>
        </section>
      )}

      {/* 4. LOADING STATE STAGE STEPPER */}
      {loading && (
        <section className="max-w-2xl mx-auto p-8 bg-slate-900/30 border border-slate-850 rounded-2xl shadow-xl flex flex-col items-center justify-center text-center space-y-6">
          <Loader2 className="w-10 h-10 text-blue-500 animate-spin" />
          
          <div className="space-y-2 w-full max-w-md">
            <h3 className="text-sm font-bold text-slate-200">Analyzing Credibility Signals</h3>
            
            {/* Visual Progress Bar */}
            <div className="w-full bg-slate-950 rounded-full h-1.5 overflow-hidden border border-slate-800">
              <div 
                className="bg-gradient-to-r from-blue-500 to-indigo-500 h-full transition-all duration-1000 ease-out" 
                style={{ width: `${((loadingStep + 1) / LOADING_STEPS.length) * 100}%` }}
              />
            </div>

            {/* Stepper text items */}
            <div className="pt-4 space-y-2">
              {LOADING_STEPS.map((step, idx) => (
                <div 
                  key={idx}
                  className={`text-xs font-semibold flex items-center justify-center gap-2.5 transition-all duration-300 ${
                    idx === loadingStep 
                      ? "text-blue-400 scale-[1.02]" 
                      : idx < loadingStep 
                      ? "text-emerald-500" 
                      : "text-slate-600"
                  }`}
                >
                  {idx < loadingStep ? (
                    <CheckCircle className="w-3.5 h-3.5 shrink-0" />
                  ) : idx === loadingStep ? (
                    <Loader2 className="w-3.5 h-3.5 animate-spin shrink-0" />
                  ) : (
                    <div className="w-3.5 h-3.5 rounded-full border-2 border-slate-800 shrink-0" />
                  )}
                  <span>{step}</span>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 5. RESULTS DASHBOARD */}
      {result && !loading && (
        <section className="space-y-8 animate-fadeIn">
          
          {/* Dashboard Header Bar */}
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-4 border-b border-slate-900">
            <div>
              <span className="text-[10px] text-blue-400 font-black tracking-widest uppercase block">Credibility Analysis Complete</span>
              <h2 className="text-xl font-bold text-white tracking-tight mt-1">
                {source ? `Article: ${source.title}` : "Pasted Text Analysis"}
              </h2>
              {source && (
                <a 
                  href={source.url}
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="text-xs text-slate-500 font-medium hover:underline inline-flex items-center gap-1 mt-1"
                >
                  <Link2 className="w-3 h-3" />
                  <span>{source.url}</span>
                </a>
              )}
            </div>

            <button
              onClick={handleReset}
              className="px-4 py-2 text-xs font-bold bg-slate-900 border border-slate-800 hover:bg-slate-850 text-slate-300 rounded-lg flex items-center gap-1.5 transition active:scale-[0.98]"
            >
              <RefreshCw className="w-3.5 h-3.5" />
              Analyze Another Article
            </button>
          </div>

          {/* Metric Overview Row (Gauge + Scores Breakdown) */}
          <div className="grid gap-6 lg:grid-cols-3">
            {/* Semicircular Credibility Gauge */}
            <div className="lg:col-span-1">
              <CredibilityGauge 
                score={result.credibilityScore} 
                verdict={result.verdict}
                safetyRisk={result.safetyRisk}
              />
            </div>

            {/* Score Breakdown & Executive Summary */}
            <div className="lg:col-span-2 p-6 bg-slate-900/40 rounded-2xl border border-slate-800 shadow-xl flex flex-col justify-between space-y-6">
              
              {/* Executive Summary */}
              <div className="space-y-2">
                <h3 className="text-xs font-black text-slate-400 uppercase tracking-wider flex items-center gap-1.5">
                  <FileSearch className="w-3.5 h-3.5 text-blue-400" />
                  Executive Summary
                </h3>
                <p className="text-sm text-slate-200 leading-relaxed font-medium">
                  {result.summary}
                </p>
              </div>

              {/* Three Breakdown Sliders */}
              <div className="grid gap-4 sm:grid-cols-3 pt-2">
                {/* 1. Evidence Quality */}
                <div className="bg-slate-950/60 p-4 rounded-xl border border-slate-850 flex flex-col justify-between space-y-2.5">
                  <div className="flex items-center justify-between">
                    <span className="text-[11px] text-slate-400 font-bold uppercase tracking-wider">Evidence Quality</span>
                    <span className="text-xs font-extrabold text-white">{result.evidenceQuality.score}/100</span>
                  </div>
                  <div className="w-full bg-slate-850 h-1.5 rounded-full overflow-hidden">
                    <div 
                      className={`h-full rounded-full ${
                        result.evidenceQuality.score >= 70 
                          ? "bg-emerald-500" 
                          : result.evidenceQuality.score >= 40 
                          ? "bg-amber-500" 
                          : "bg-rose-500"
                      }`}
                      style={{ width: `${result.evidenceQuality.score}%` }}
                    />
                  </div>
                  <p className="text-[10px] text-slate-450 leading-relaxed font-medium">
                    {result.evidenceQuality.explanation}
                  </p>
                </div>

                {/* 2. Source Transparency */}
                <div className="bg-slate-950/60 p-4 rounded-xl border border-slate-850 flex flex-col justify-between space-y-2.5">
                  <div className="flex items-center justify-between">
                    <span className="text-[11px] text-slate-400 font-bold uppercase tracking-wider">Transparency</span>
                    <span className="text-xs font-extrabold text-white">{result.sourceTransparency.score}/100</span>
                  </div>
                  <div className="w-full bg-slate-850 h-1.5 rounded-full overflow-hidden">
                    <div 
                      className={`h-full rounded-full ${
                        result.sourceTransparency.score >= 70 
                          ? "bg-emerald-500" 
                          : result.sourceTransparency.score >= 40 
                          ? "bg-amber-500" 
                          : "bg-rose-500"
                      }`}
                      style={{ width: `${result.sourceTransparency.score}%` }}
                    />
                  </div>
                  <p className="text-[10px] text-slate-450 leading-relaxed font-medium">
                    {result.sourceTransparency.explanation}
                  </p>
                </div>

                {/* 3. Linguistic/Manipulation Risk */}
                <div className="bg-slate-950/60 p-4 rounded-xl border border-slate-850 flex flex-col justify-between space-y-2.5">
                  <div className="flex items-center justify-between">
                    <span className="text-[11px] text-slate-400 font-bold uppercase tracking-wider">Linguistic Risk</span>
                    <span className="text-xs font-extrabold text-white">{result.languageRisk.score}/100</span>
                  </div>
                  {/* Note: High Linguistic Risk score represents a danger/exaggeration signal. So slider color is inverted: high is red, low is green */}
                  <div className="w-full bg-slate-850 h-1.5 rounded-full overflow-hidden">
                    <div 
                      className={`h-full rounded-full ${
                        result.languageRisk.score >= 60 
                          ? "bg-rose-500" 
                          : result.languageRisk.score >= 30 
                          ? "bg-amber-500" 
                          : "bg-emerald-500"
                      }`}
                      style={{ width: `${result.languageRisk.score}%` }}
                    />
                  </div>
                  <p className="text-[10px] text-slate-450 leading-relaxed font-medium">
                    {result.languageRisk.explanation}
                  </p>
                </div>
              </div>

            </div>
          </div>

          {/* Claim-Level Analysis */}
          <ClaimsAnalysis claims={result.claims} />

          {/* Red Flags & Positive Signals Row */}
          <RedFlags flags={result.redFlags} positiveSignals={result.positiveSignals} />

          {/* Missing Evidence & Next Steps Row */}
          <div className="grid gap-6 md:grid-cols-2">
            {/* Missing Evidence Panel */}
            <div className="p-6 bg-slate-900/40 rounded-xl border border-slate-800 shadow-md">
              <h3 className="text-sm font-bold text-white tracking-tight flex items-center gap-2 mb-4">
                <AlertTriangle className="w-4 h-4 text-amber-500" />
                <span>Omissions & Missing Critical Evidence</span>
              </h3>
              {result.missingEvidence.length === 0 ? (
                <p className="text-slate-500 text-xs font-medium">No critical evidentiary omissions noted.</p>
              ) : (
                <ul className="space-y-2.5">
                  {result.missingEvidence.map((item, idx) => (
                    <li 
                      key={idx}
                      className="flex items-start gap-2.5 text-xs text-slate-350 font-medium bg-slate-950/40 p-3 rounded-lg border border-slate-850/80"
                    >
                      <TrendingDown className="w-4 h-4 text-rose-450 shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            {/* Recommended Next Steps */}
            <div className="p-6 bg-slate-900/40 rounded-xl border border-slate-800 shadow-md">
              <h3 className="text-sm font-bold text-white tracking-tight flex items-center gap-2 mb-4">
                <Info className="w-4 h-4 text-blue-500" />
                <span>Safer Next Steps & Guidance</span>
              </h3>
              <ul className="space-y-2.5">
                {result.recommendedNextSteps.map((step, idx) => (
                  <li 
                    key={idx}
                    className="flex items-start gap-2.5 text-xs text-slate-300 font-medium bg-slate-950/40 p-3 rounded-lg border border-slate-850/80"
                  >
                    <ArrowRight className="w-4 h-4 text-blue-400 shrink-0 mt-0.5" />
                    <span>{step}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Education & Limitations Disclaimer Panel */}
          <LimitationsPanel />

        </section>
      )}

      {/* 6. STATIC FEATURES & CAPABILITIES HIGHLIGHTS (If no results) */}
      {!result && !loading && (
        <section className="grid gap-6 md:grid-cols-3">
          <div className="p-5 rounded-2xl bg-slate-900/30 border border-slate-900 hover:border-slate-850 transition">
            <h3 className="text-sm font-bold text-white">Linguistic Danger Signal Scan</h3>
            <p className="text-xs text-slate-500 mt-2 leading-relaxed">
              Finds exaggerated timelines, conspiracy undertones, miracle claim framing, absolute treatments, and clickbait hooks.
            </p>
          </div>
          <div className="p-5 rounded-2xl bg-slate-900/30 border border-slate-900 hover:border-slate-850 transition">
            <h3 className="text-sm font-bold text-white">Claim-by-Claim Deep Dive</h3>
            <p className="text-xs text-slate-500 mt-2 leading-relaxed">
              Isolates assertions of therapeutic benefits and rates individual confidence, supportability, and rationale.
            </p>
          </div>
          <div className="p-5 rounded-2xl bg-slate-900/30 border border-slate-900 hover:border-slate-850 transition">
            <h3 className="text-sm font-bold text-white">Source transparency Analysis</h3>
            <p className="text-xs text-slate-500 mt-2 leading-relaxed">
              Examines clinical references and author professional expertise disclosures, noting what evidence remains omitted.
            </p>
          </div>
        </section>
      )}
      
    </div>
  );
}

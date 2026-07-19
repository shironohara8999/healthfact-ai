import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "HealthFact AI — Medical Misinformation & Credibility Analyzer",
  description:
    "Analyze online health articles and medical claims. HealthFact AI extracts medical assertions, flags misinformation risk, and evaluates clinical source citation quality.",
  keywords: ["health fact-check", "medical misinformation", "credibility analyzer", "health claims", "gemini health analyzer"],
  authors: [{ name: "HealthFact AI" }],
  openGraph: {
    title: "HealthFact AI — Medical Misinformation & Credibility Analyzer",
    description: "Analyze online health articles and medical claims for linguistic credibility, evidence citations, and safety warning signs.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable} h-full antialiased dark`}>
      <body className="min-h-full flex flex-col bg-slate-950 text-slate-100 selection:bg-blue-500/30 selection:text-blue-200">
        <header className="border-b border-slate-900 bg-slate-950/80 backdrop-blur-md sticky top-0 z-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-blue-600 to-indigo-500 flex items-center justify-center font-black text-white text-md shadow-lg shadow-blue-500/20">
                H
              </div>
              <span className="text-md font-extrabold tracking-tight bg-gradient-to-r from-white via-slate-100 to-slate-400 bg-clip-text text-transparent">
                HealthFact <span className="text-blue-500 text-sm font-semibold">AI</span>
              </span>
            </div>
            <div className="flex items-center gap-4">
              <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-blue-500/10 text-blue-400 border border-blue-500/20 animate-pulse">
                Hackathon MVP
              </span>
            </div>
          </div>
        </header>

        <main className="flex-grow">{children}</main>

        <footer className="border-t border-slate-900 bg-slate-950 py-8 text-center text-xs text-slate-500">
          <div className="max-w-7xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-4">
            <p>&copy; {new Date().getFullYear()} HealthFact AI. All rights reserved.</p>
            <p className="max-w-md text-[11px] text-slate-600 text-left sm:text-right">
              Disclaimer: For education and credibility signal analysis only. Not medical advice. Always consult a healthcare professional.
            </p>
          </div>
        </footer>
      </body>
    </html>
  );
}


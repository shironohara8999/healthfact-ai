# HealthFact AI — AI-Powered Medical Misinformation & Health Article Credibility Analyzer

HealthFact AI is a production-ready hackathon MVP built to scan online health articles and medical text for credibility signals, logical fallacies, source citations, linguistic manipulation (e.g. fear-mongering, miracle cures), and clinical safety risks.

It is designed to evaluate **credibility-risk patterns** in communication rather than act as a clinical validation device or absolute truth detector.

---

## 🚀 Key Features

*   **Dual Analysis Modes:**
    *   **Paste Article:** Input raw health news or social media copy.
    *   **Analyze URL:** Provide a public article link; the server fetches the page, strips noise (ads, headers, scripts) using Cheerio, and runs the credibility evaluation.
*   **Structured AI Generation:** Enforces strict response schemas using the official `@google/genai` SDK and double-validates inputs and outputs with **Zod** for high reliability.
*   **Visual Credibility Index:** Returns a dynamic 0–100 credibility score with safety warnings (Low, Moderate, High risk).
*   **Granular Claim-Level Analysis:** Isolates specific health assertions, mapping out individual ratings (Supported/Reasonable, Uncertain, Potentially Misleading), confidence levels, and clinical reasoning.
*   **Omission & Red Flag Scan:** Flags exaggerated timelines, miracle-cure promises, commercial bias, and lists missing citations or trial evidence.
*   **Judge Demo Templates:** Includes two built-in sample articles (a highly suspicious miracle-cure article vs. a cautious clinical cinnamon review) to allow instant judging.

---

## 🛠️ Architecture Flow

```
              ┌────────────────────────┐
              │     Next.js Portal     │
              └───────────┬────────────┘
                          │ (Paste Article OR Analyze URL)
                          ▼
              ┌────────────────────────┐
              │   POST /api/analyze    │
              └───────────┬────────────┘
                          │
            ┌─────────────┴─────────────┐
            ▼ (If URL)                  ▼ (If Text)
     ┌─────────────┐             ┌─────────────┐
     │ Cheerio Web │             │ Sanitize &  │
     │   Scraper   │             │ Limit Input │
     └──────┬──────┘             └──────┬──────┘
            │                           │
            └─────────────┬─────────────┘
                          ▼
            ┌────────────────────────┐
            │   Google Gemini API    │
            │  ("gemini-2.5-flash")  │
            │  Structured Schema JSON│
            └───────────┬────────────┘
                          │
                          ▼
            ┌────────────────────────┐
            │   Zod Schema Parser    │
            │ (Type Validation Sync) │
            └───────────┬────────────┘
                          │
                          ▼
            ┌────────────────────────┐
            │   Results Dashboard    │
            └────────────────────────┘
```

---

## 📦 Tech Stack

*   **Core:** Next.js 15 (App Router) + TypeScript
*   **Styling:** Tailwind CSS v4
*   **AI Engine:** Google Gemini API via `@google/genai`
*   **HTML Scraping:** Cheerio (safe server-side text extraction)
*   **Validation:** Zod

---

## ⚙️ Local Setup

### 1. Prerequisites
Ensure you have **Node.js 18.x** or higher installed.

### 2. Clone and Install Dependencies
```bash
npm install
```

### 3. Setup Environment Variables
Create a `.env.local` file at the root of the project:
```bash
GEMINI_API_KEY=your_actual_google_studio_api_key
```
*(You can obtain a free API key from [Google AI Studio](https://aistudio.google.com/))*

### 4. Run Development Server
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) in your browser.

### 5. Production Build & Start
```bash
npm run build
npm run start
```

---

## ⚖️ Verification & Limitations Guidance
HealthFact AI analyzes style, syntax, and citation patterns. It does not access live clinical databases or electronic health registries. A prominent **Disclaimer and Verification Limitations Panel** is included on the dashboard to guide users to authoritative reference portals (e.g., PubMed, CDC, NIH, WHO) and direct consultation with licensed medical practitioners.

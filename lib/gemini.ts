import { GoogleGenAI } from "@google/genai";
import { AnalysisResult, AnalysisResultSchema } from "./schema";

const systemInstruction = `You are HealthFact AI, a health-information credibility analysis assistant.

Analyze the supplied content for credibility signals and misinformation risk.

Evaluate:
- medical and health claims
- quality of evidence presented
- presence or absence of citations
- source transparency
- exaggerated certainty
- miracle cure language
- fear-based language
- conspiracy framing
- misuse of statistics
- confusion between correlation and causation
- dangerous advice encouraging users to avoid professional medical care
- absolute treatment claims
- commercial bias where apparent

Important rules:
- Do not diagnose a person.
- Do not prescribe treatment.
- Do not claim certainty when evidence cannot be verified.
- Clearly distinguish lack of evidence from proven falsehood.
- Never invent citations, studies, WHO recommendations or medical facts.
- If external verification is unavailable, explicitly state that limitation.
- Scores must be justified by the analysis.
- Present this as an AI credibility and misinformation risk analyzer, not an absolute truth detector.

Return only valid JSON matching the requested schema.`;

const responseSchema = {
  type: "OBJECT",
  properties: {
    credibilityScore: { 
      type: "INTEGER", 
      description: "Credibility score from 0 to 100 based on evidence quality, source transparency, claim reliability, language risk, and safety risk." 
    },
    verdict: { 
      type: "STRING", 
      enum: ["Higher Credibility", "Needs Caution", "High Misinformation Risk"], 
      description: "Overall verdict of the health content credibility." 
    },
    summary: { 
      type: "STRING", 
      description: "Brief executive summary of the content and its credibility evaluation." 
    },
    evidenceQuality: {
      type: "OBJECT",
      properties: {
        score: { type: "INTEGER", description: "Score from 0 to 100 representing the quality, rigor, and validity of evidence/citations." },
        explanation: { type: "STRING", description: "Explanation of the evidence quality assessment." }
      },
      required: ["score", "explanation"]
    },
    sourceTransparency: {
      type: "OBJECT",
      properties: {
        score: { type: "INTEGER", description: "Score from 0 to 100 based on citations, disclosure of author credentials, conflicts of interest, and publisher transparency." },
        explanation: { type: "STRING", description: "Explanation of source transparency." }
      },
      required: ["score", "explanation"]
    },
    languageRisk: {
      type: "OBJECT",
      properties: {
        score: { type: "INTEGER", description: "Score from 0 to 100 where higher score means higher risk of emotional manipulation, fear-mongering, miracle cure phrasing, or exaggerations." },
        explanation: { type: "STRING", description: "Explanation of language and manipulation assessment." }
      },
      required: ["score", "explanation"]
    },
    safetyRisk: { 
      type: "STRING", 
      enum: ["Low", "Moderate", "High"], 
      description: "Overall safety risk if a user follows the advice in the article." 
    },
    claims: {
      type: "ARRAY",
      items: {
        type: "OBJECT",
        properties: {
          claim: { type: "STRING", description: "The specific extracted medical/health claim." },
          assessment: { type: "STRING", enum: ["Supported/Reasonable", "Uncertain", "Potentially Misleading"], description: "Assessment of this specific claim." },
          confidence: { type: "INTEGER", description: "Confidence score (0-100) of the assessment." },
          reason: { type: "STRING", description: "Brief explanation of why this claim was assessed this way." }
        },
        required: ["claim", "assessment", "confidence", "reason"]
      },
      description: "List of core medical or health claims extracted from the text."
    },
    redFlags: {
      type: "ARRAY",
      items: {
        type: "OBJECT",
        properties: {
          title: { type: "STRING", description: "Name of the red flag (e.g. Absolute Cure Claim, Conspiracy Framing, Exaggerated Timelines)." },
          explanation: { type: "STRING", description: "Detailed explanation of why this is a warning signal." },
          severity: { type: "STRING", enum: ["Low", "Medium", "High"] }
        },
        required: ["title", "explanation", "severity"]
      },
      description: "Any suspicious indicators or fallacies found in the content."
    },
    positiveSignals: {
      type: "ARRAY",
      items: { type: "STRING" },
      description: "Good practices observed, such as consulting doctors, referencing double-blind trials, transparent disclosures, or acknowledging limitations."
    },
    missingEvidence: {
      type: "ARRAY",
      items: { type: "STRING" },
      description: "What key evidence, studies, or safety disclosures are missing from the article."
    },
    recommendedNextSteps: {
      type: "ARRAY",
      items: { type: "STRING" },
      description: "Practical and safer next steps for a reader (e.g., questions to ask a doctor, authoritative sources to check)."
    }
  },
  required: [
    "credibilityScore",
    "verdict",
    "summary",
    "evidenceQuality",
    "sourceTransparency",
    "languageRisk",
    "safetyRisk",
    "claims",
    "redFlags",
    "positiveSignals",
    "missingEvidence",
    "recommendedNextSteps"
  ]
};

export async function analyzeContent(text: string): Promise<AnalysisResult> {
  const apiKey = process.env.GEMINI_API_KEY;

  if (!apiKey || apiKey === "your_key_here" || apiKey === "your_gemini_api_key_here") {
    throw new Error(
      "GEMINI_API_KEY is not configured. Please set your real API key in `.env.local` to run analyses."
    );
  }

  const ai = new GoogleGenAI({ apiKey });

  try {
    const response = await ai.models.generateContent({
      model: "gemini-flash-latest",
      contents: `Please analyze the following health/medical content and return the JSON analysis report.

Article Content:
${text}`,
      config: {
        systemInstruction,
        responseMimeType: "application/json",
        responseSchema: responseSchema as any,
      },
    });

    const responseText = response.text;
    if (!responseText) {
      throw new Error("Empty response received from the Gemini API.");
    }

    const parsedJson = JSON.parse(responseText);
    
    // Validate with Zod for safety and type enforcement
    const validatedData = AnalysisResultSchema.parse(parsedJson);
    return validatedData;
  } catch (error: any) {
    console.error("Gemini API call or validation failed:", error);
    if (error instanceof SyntaxError) {
      throw new Error("Failed to parse the Gemini response as valid JSON.");
    }
    // Return a readable error message
    throw new Error(error.message || "An unexpected error occurred during AI analysis.");
  }
}

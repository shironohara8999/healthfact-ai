import { z } from "zod";

export const EvidenceQualitySchema = z.object({
  score: z.number().min(0).max(100),
  explanation: z.string(),
});

export const SourceTransparencySchema = z.object({
  score: z.number().min(0).max(100),
  explanation: z.string(),
});

export const LanguageRiskSchema = z.object({
  score: z.number().min(0).max(100),
  explanation: z.string(),
});

export const ClaimSchema = z.object({
  claim: z.string(),
  assessment: z.enum(["Supported/Reasonable", "Uncertain", "Potentially Misleading"]),
  confidence: z.number().min(0).max(100),
  reason: z.string(),
});

export const RedFlagSchema = z.object({
  title: z.string(),
  explanation: z.string(),
  severity: z.enum(["Low", "Medium", "High"]),
});

export const AnalysisResultSchema = z.object({
  credibilityScore: z.number().min(0).max(100),
  verdict: z.enum(["Higher Credibility", "Needs Caution", "High Misinformation Risk"]),
  summary: z.string(),
  evidenceQuality: EvidenceQualitySchema,
  sourceTransparency: SourceTransparencySchema,
  languageRisk: LanguageRiskSchema,
  safetyRisk: z.enum(["Low", "Moderate", "High"]),
  claims: z.array(ClaimSchema),
  redFlags: z.array(RedFlagSchema),
  positiveSignals: z.array(z.string()),
  missingEvidence: z.array(z.string()),
  recommendedNextSteps: z.array(z.string()),
});

export type EvidenceQuality = z.infer<typeof EvidenceQualitySchema>;
export type SourceTransparency = z.infer<typeof SourceTransparencySchema>;
export type LanguageRisk = z.infer<typeof LanguageRiskSchema>;
export type Claim = z.infer<typeof ClaimSchema>;
export type RedFlag = z.infer<typeof RedFlagSchema>;
export type AnalysisResult = z.infer<typeof AnalysisResultSchema>;

// ─────────────────────────────────────────────────────────────────────────────
// INFERENCE ENGINE  —  Rule-Based Medical Expert System
//
// Scoring Formula:
//   requiredScore  = (matched required symptoms) / (total required symptoms) × 0.70
//   supportingScore = (matched supporting symptoms) / (total supporting symptoms) × 0.30
//   finalScore     = requiredScore + supportingScore
//
// Conditions:
//   • If matched required < 60% → discard (rule does not fire)
//   • Sort by finalScore descending
//   • Return top 3 results
// ─────────────────────────────────────────────────────────────────────────────

import { KNOWLEDGE_BASE, Disease } from "./knowledgeBase";

export interface DiagnosisResult {
  disease: Disease;
  score: number;           // 0–1 final weighted score
  confidence: "HIGH" | "MEDIUM" | "LOW";
  matchedRequired: string[];
  missedRequired: string[];
  matchedSupporting: string[];
  requiredRatio: number;   // 0–1
  supportingRatio: number; // 0–1
  fired: boolean;
}

export interface ExplanationEntry {
  ruleIndex: number;
  diseaseName: string;
  matched: string[];
  missed: string[];
  confidence: number;
  fired: boolean;
  reason: string;
}

export interface InferenceOutput {
  results: DiagnosisResult[];
  explanation: ExplanationEntry[];
  totalRulesChecked: number;
  totalRulesFired: number;
  selectedSymptoms: string[];
  timestamp: string;
}

// ─── Helpers ──────────────────────────────────────────────────────────────────

function confidenceLabel(score: number): "HIGH" | "MEDIUM" | "LOW" {
  if (score >= 0.75) return "HIGH";
  if (score >= 0.50) return "MEDIUM";
  return "LOW";
}

// ─── Main Inference Function ──────────────────────────────────────────────────

export function runInference(selectedSymptoms: string[]): InferenceOutput {
  const selected = new Set(selectedSymptoms);
  const explanation: ExplanationEntry[] = [];
  const results: DiagnosisResult[] = [];

  KNOWLEDGE_BASE.forEach((disease, idx) => {
    const matchedRequired  = disease.required.filter((s) => selected.has(s));
    const missedRequired   = disease.required.filter((s) => !selected.has(s));
    const matchedSupporting = disease.supporting.filter((s) => selected.has(s));

    const requiredRatio    = matchedRequired.length  / Math.max(disease.required.length, 1);
    const supportingRatio  = matchedSupporting.length / Math.max(disease.supporting.length, 1);

    const MIN_REQUIRED_THRESHOLD = 0.60; // 60%
    const fired = requiredRatio >= MIN_REQUIRED_THRESHOLD;

    // Weighted score
    const score = fired
      ? requiredRatio * 0.70 + supportingRatio * 0.30
      : 0;

    const allMatched = [...matchedRequired, ...matchedSupporting];

    const reason = fired
      ? `Rule fired. ${matchedRequired.length}/${disease.required.length} required symptoms matched (${Math.round(requiredRatio * 100)}%). ` +
        `${matchedSupporting.length}/${disease.supporting.length} supporting symptoms matched (${Math.round(supportingRatio * 100)}%).`
      : `Rule discarded. Only ${Math.round(requiredRatio * 100)}% of required symptoms matched (threshold: 60%).`;

    explanation.push({
      ruleIndex:   idx + 1,
      diseaseName: disease.name,
      matched:     allMatched,
      missed:      missedRequired,
      confidence:  Math.round(score * 100),
      fired,
      reason,
    });

    if (fired) {
      results.push({
        disease,
        score,
        confidence: confidenceLabel(score),
        matchedRequired,
        missedRequired,
        matchedSupporting,
        requiredRatio,
        supportingRatio,
        fired,
      });
    }
  });

  // Sort by score descending, take top 3
  results.sort((a, b) => b.score - a.score);
  const top3 = results.slice(0, 3);

  return {
    results: top3,
    explanation,
    totalRulesChecked: KNOWLEDGE_BASE.length,
    totalRulesFired:   results.length,
    selectedSymptoms,
    timestamp: new Date().toISOString(),
  };
}

"use client";

import { DiagnosisResult, InferenceOutput } from "@/lib/inferenceEngine";
import { SYMPTOMS } from "@/lib/knowledgeBase";

interface Props {
  output: InferenceOutput | null;
  isRunning: boolean;
  hasSelected: boolean;
}

const SYMPTOM_MAP = Object.fromEntries(SYMPTOMS.map((s) => [s.id, s.label]));

function label(id: string) {
  return SYMPTOM_MAP[id] ?? id.replace(/_/g, " ");
}

function ConfidenceBadge({ level }: { level: "HIGH" | "MEDIUM" | "LOW" }) {
  const styles: Record<string, { bg: string; color: string; dot: string }> = {
    HIGH:   { bg: "var(--green-pale)",  color: "var(--green)",  dot: "#3d7a5c" },
    MEDIUM: { bg: "var(--yellow-pale)", color: "#7a5c00",        dot: "#c8a200" },
    LOW:    { bg: "var(--red-pale)",    color: "#a33",           dot: "#cc3333" },
  };
  const s = styles[level];
  return (
    <span
      style={{
        background: s.bg,
        color: s.color,
        borderRadius: 20,
        padding: "3px 10px",
        fontSize: 11,
        fontWeight: 700,
        letterSpacing: "0.04em",
        display: "inline-flex",
        alignItems: "center",
        gap: 5,
      }}
    >
      <span
        style={{
          width: 6,
          height: 6,
          borderRadius: "50%",
          background: s.dot,
          display: "inline-block",
        }}
      />
      {level}
    </span>
  );
}

function DiagnosisCard({
  result,
  rank,
}: {
  result: DiagnosisResult;
  rank: number;
}) {
  const pct = Math.round(result.score * 100);

  return (
    <div
      className="animate-fade-in-up"
      style={{
        border: `1.5px solid ${rank === 1 ? "var(--orange)" : "var(--border)"}`,
        borderRadius: 12,
        padding: 18,
        background: rank === 1 ? "var(--orange-pale)" : "white",
        position: "relative",
        overflow: "hidden",
      }}
      id={`diagnosis-${result.disease.id}`}
    >
      {rank === 1 && (
        <div
          style={{
            position: "absolute",
            top: 10,
            right: 12,
            fontSize: 10,
            fontWeight: 700,
            color: "var(--orange)",
            background: "white",
            padding: "2px 8px",
            borderRadius: 20,
            border: "1px solid var(--orange)",
            letterSpacing: "0.05em",
          }}
        >
          TOP MATCH
        </div>
      )}

      {/* Header row */}
      <div style={{ display: "flex", alignItems: "flex-start", gap: 10, marginBottom: 12 }}>
        <div
          style={{
            width: 28,
            height: 28,
            borderRadius: "50%",
            background: rank === 1 ? "var(--orange)" : "var(--cream-dark)",
            color: rank === 1 ? "white" : "var(--brown-mid)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontSize: 13,
            fontWeight: 700,
            flexShrink: 0,
          }}
        >
          {rank}
        </div>
        <div style={{ flex: 1 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 8, flexWrap: "wrap" }}>
            <h3
              style={{
                margin: 0,
                fontSize: 15,
                fontWeight: 700,
                color: "var(--brown)",
              }}
            >
              {result.disease.name}
            </h3>
            <ConfidenceBadge level={result.confidence} />
            <span
              style={{
                fontSize: 11,
                color: "var(--brown-light)",
                background: "var(--cream-dark)",
                padding: "2px 8px",
                borderRadius: 20,
              }}
            >
              {result.disease.category}
            </span>
          </div>
        </div>
      </div>

      {/* Progress bar */}
      <div style={{ marginBottom: 10 }}>
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            marginBottom: 5,
          }}
        >
          <span style={{ fontSize: 12, color: "var(--brown-light)" }}>
            Confidence Score
          </span>
          <span
            style={{ fontSize: 14, fontWeight: 700, color: "var(--brown)" }}
          >
            {pct}%
          </span>
        </div>
        <div
          style={{
            height: 8,
            background: "var(--cream-dark)",
            borderRadius: 4,
            overflow: "hidden",
          }}
        >
          <div
            className="progress-bar-fill"
            style={{
              height: "100%",
              width: `${pct}%`,
              background:
                result.confidence === "HIGH"
                  ? "var(--green)"
                  : result.confidence === "MEDIUM"
                  ? "#c8a200"
                  : "#cc3333",
              borderRadius: 4,
            }}
          />
        </div>
      </div>

      {/* Sub scores */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: 8,
          marginBottom: 12,
        }}
      >
        {[
          {
            label: "Required Match",
            value: Math.round(result.requiredRatio * 100),
            weight: "70%",
          },
          {
            label: "Supporting Match",
            value: Math.round(result.supportingRatio * 100),
            weight: "30%",
          },
        ].map((item) => (
          <div
            key={item.label}
            style={{
              background: "rgba(255,255,255,0.7)",
              borderRadius: 8,
              padding: "8px 10px",
              border: "1px solid var(--border)",
            }}
          >
            <div
              style={{
                fontSize: 10,
                color: "var(--brown-light)",
                marginBottom: 2,
              }}
            >
              {item.label}{" "}
              <span style={{ color: "var(--orange)", fontWeight: 600 }}>
                (wt: {item.weight})
              </span>
            </div>
            <div
              style={{ fontSize: 16, fontWeight: 700, color: "var(--brown)" }}
            >
              {item.value}%
            </div>
          </div>
        ))}
      </div>

      {/* Matched symptoms */}
      <div style={{ marginBottom: 10 }}>
        <p
          style={{
            fontSize: 11,
            fontWeight: 600,
            color: "var(--brown-light)",
            margin: "0 0 6px",
            textTransform: "uppercase",
            letterSpacing: "0.05em",
          }}
        >
          Matched Symptoms
        </p>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 5 }}>
          {result.matchedRequired.map((s) => (
            <span key={s} className="tag-matched" style={{ padding: "2px 9px", fontSize: 11 }}>
              ✓ {label(s)}
            </span>
          ))}
          {result.matchedSupporting.map((s) => (
            <span
              key={s}
              style={{
                background: "var(--green-pale)",
                color: "var(--green)",
                borderRadius: 20,
                padding: "2px 9px",
                fontSize: 11,
                opacity: 0.8,
              }}
            >
              ~ {label(s)}
            </span>
          ))}
          {result.missedRequired.map((s) => (
            <span key={s} className="tag-missing" style={{ padding: "2px 9px", fontSize: 11 }}>
              ✗ {label(s)}
            </span>
          ))}
        </div>
      </div>

      {/* Description */}
      <p
        style={{
          fontSize: 12,
          color: "var(--brown-mid)",
          margin: 0,
          lineHeight: 1.55,
          borderTop: "1px solid var(--border)",
          paddingTop: 10,
        }}
      >
        {result.disease.description}
      </p>
    </div>
  );
}

export default function DiagnosisPanel({ output, isRunning, hasSelected }: Props) {
  // Loading state
  if (isRunning) {
    return (
      <section
        style={{
          background: "white",
          border: "1px solid var(--border)",
          borderRadius: 14,
          boxShadow: "0 2px 16px var(--shadow)",
          padding: 24,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          minHeight: 320,
          gap: 16,
        }}
      >
        <div
          className="animate-spin-slow"
          style={{ fontSize: 40, display: "inline-block" }}
        >
          ⚙
        </div>
        <p
          className="animate-pulse-soft"
          style={{
            fontSize: 15,
            color: "var(--brown-mid)",
            fontWeight: 600,
            textAlign: "center",
          }}
        >
          Running inference engine…
          <br />
          <span
            style={{
              fontSize: 12,
              fontWeight: 400,
              color: "var(--brown-light)",
            }}
          >
            Matching symptoms against knowledge base
          </span>
        </p>
      </section>
    );
  }

  // Empty state
  if (!output) {
    return (
      <section
        style={{
          background: "white",
          border: "1px solid var(--border)",
          borderRadius: 14,
          boxShadow: "0 2px 16px var(--shadow)",
          padding: 32,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          minHeight: 320,
          gap: 12,
          textAlign: "center",
        }}
      >
        <div style={{ fontSize: 48 }}>🔬</div>
        <h2
          style={{
            fontSize: 16,
            fontWeight: 700,
            color: "var(--brown)",
            margin: 0,
          }}
        >
          {hasSelected ? "Ready to diagnose" : "Select symptoms to begin"}
        </h2>
        <p style={{ fontSize: 13, color: "var(--brown-light)", margin: 0, maxWidth: 260 }}>
          {hasSelected
            ? "Click \u201cRun Inference Engine\u201d to analyze your symptoms against the knowledge base."
            : "Choose symptoms from the left panel. The inference engine will match them against 9 disease rules."}
        </p>
      </section>
    );
  }

  // No results
  if (output.results.length === 0) {
    return (
      <section
        style={{
          background: "white",
          border: "1px solid var(--border)",
          borderRadius: 14,
          boxShadow: "0 2px 16px var(--shadow)",
          padding: 32,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          minHeight: 320,
          gap: 12,
          textAlign: "center",
        }}
      >
        <div style={{ fontSize: 48 }}>🤷</div>
        <h2 style={{ fontSize: 16, fontWeight: 700, color: "var(--brown)", margin: 0 }}>
          No match found
        </h2>
        <p style={{ fontSize: 13, color: "var(--brown-light)", margin: 0, maxWidth: 260 }}>
          No disease rules fired with ≥60% required symptom match. Try selecting
          more specific symptom combinations.
        </p>
      </section>
    );
  }

  return (
    <section
      style={{
        background: "white",
        border: "1px solid var(--border)",
        borderRadius: 14,
        boxShadow: "0 2px 16px var(--shadow)",
        overflow: "hidden",
      }}
    >
      {/* Header */}
      <div
        style={{
          padding: "18px 20px 14px",
          borderBottom: "1px solid var(--border)",
          background: "var(--cream)",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <span style={{ fontSize: 20 }}>📊</span>
          <h2 style={{ fontSize: 16, fontWeight: 700, color: "var(--brown)", margin: 0 }}>
            Diagnosis Results
          </h2>
        </div>
        <p style={{ fontSize: 12, color: "var(--brown-light)", margin: "6px 0 0" }}>
          {output.totalRulesFired} of {output.totalRulesChecked} rules fired ·{" "}
          Showing top {output.results.length} matches ·{" "}
          {output.selectedSymptoms.length} symptoms analyzed
        </p>
      </div>

      {/* Cards */}
      <div
        style={{ padding: "16px", display: "flex", flexDirection: "column", gap: 14 }}
        className="stagger-children"
      >
        {output.results.map((r, i) => (
          <DiagnosisCard key={r.disease.id} result={r} rank={i + 1} />
        ))}
      </div>

      {/* Disclaimer */}
      <div
        style={{
          margin: "0 16px 16px",
          padding: "10px 14px",
          background: "var(--yellow-pale)",
          borderRadius: 8,
          border: "1px solid #e8d080",
          fontSize: 11,
          color: "#7a5c00",
          lineHeight: 1.5,
        }}
      >
        ⚠️ <strong>Academic demonstration only.</strong> This rule-based system is not a medical device. Always consult a qualified healthcare professional for medical advice.
      </div>
    </section>
  );
}

"use client";

import { InferenceOutput, ExplanationEntry } from "@/lib/inferenceEngine";
import { KNOWLEDGE_BASE } from "@/lib/knowledgeBase";
import { useState } from "react";
import { SYMPTOMS } from "@/lib/knowledgeBase";

interface Props {
  output: InferenceOutput | null;
  activeFlowStep: number; // 0 = none, 1 = UI, 2 = Engine, 3 = KB, 4 = done
}

const SYMPTOM_MAP = Object.fromEntries(SYMPTOMS.map((s) => [s.id, s.label]));
function label(id: string) {
  return SYMPTOM_MAP[id] ?? id.replace(/_/g, " ");
}

const FLOW_NODES = [
  { id: "ui",          icon: "🖥️",  label: "User Interface",      desc: "Symptom inputs" },
  { id: "engine",      icon: "⚙️",  label: "Inference Engine",    desc: "Rule matching & scoring" },
  { id: "kb",          icon: "📚",  label: "Knowledge Base",      desc: "IF-THEN disease rules" },
  { id: "explanation", icon: "💬",  label: "Explanation Facility", desc: "Reasoning trace" },
];

function FlowArrow() {
  return (
    <div
      style={{
        width: 2,
        height: 18,
        background: "var(--border)",
        margin: "0 auto",
      }}
    />
  );
}

export default function ArchitecturePanel({ output, activeFlowStep }: Props) {
  const [activeTab, setActiveTab] = useState<"architecture" | "rules" | "explanation">(
    "architecture"
  );

  const firedIds = output
    ? new Set(output.results.map((r) => r.disease.id))
    : new Set<string>();

  return (
    <aside
      style={{
        background: "white",
        border: "1px solid var(--border)",
        borderRadius: 14,
        boxShadow: "0 2px 16px var(--shadow)",
        display: "flex",
        flexDirection: "column",
        overflow: "hidden",
      }}
    >
      {/* Header */}
      <div
        style={{
          padding: "18px 18px 0",
          background: "var(--cream)",
          borderBottom: "1px solid var(--border)",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 12 }}>
          <span style={{ fontSize: 20 }}>🏗️</span>
          <h2 style={{ fontSize: 16, fontWeight: 700, color: "var(--brown)", margin: 0 }}>
            System Architecture
          </h2>
        </div>

        {/* Tabs */}
        <div style={{ display: "flex", gap: 2 }}>
          {(
            [
              ["architecture", "Architecture"],
              ["rules", "Rules"],
              ["explanation", "Trace"],
            ] as const
          ).map(([tab, tabLabel]) => (
            <button
              key={tab}
              id={`tab-${tab}`}
              onClick={() => setActiveTab(tab)}
              style={{
                padding: "7px 12px",
                fontSize: 12,
                fontWeight: 600,
                border: "none",
                background: "none",
                cursor: "pointer",
                borderBottom: `2px solid ${activeTab === tab ? "var(--orange)" : "transparent"}`,
                color: activeTab === tab ? "var(--orange)" : "var(--brown-light)",
                transition: "all 0.15s",
              }}
            >
              {tabLabel}
            </button>
          ))}
        </div>
      </div>

      {/* Tab content */}
      <div style={{ flex: 1, overflowY: "auto", padding: 16 }}>

        {/* ── ARCHITECTURE TAB ── */}
        {activeTab === "architecture" && (
          <div className="animate-fade-in">
            <p style={{ fontSize: 12, color: "var(--brown-light)", marginTop: 0, marginBottom: 14, lineHeight: 1.5 }}>
              A classical expert system has four core components. The animation
              below shows data flow when inference runs.
            </p>

            {/* Flow diagram */}
            <div style={{ display: "flex", flexDirection: "column", alignItems: "stretch", gap: 0 }}>
              {FLOW_NODES.map((node, i) => {
                const isActive = activeFlowStep > i;
                return (
                  <div key={node.id}>
                    <div
                      className={`flow-node ${isActive ? "active" : ""}`}
                      style={{
                        padding: "12px 14px",
                        display: "flex",
                        alignItems: "center",
                        gap: 12,
                        background: isActive ? "var(--orange-pale)" : "var(--cream-dark)",
                        borderColor: isActive ? "var(--orange)" : "var(--border)",
                      }}
                      id={`flow-node-${node.id}`}
                    >
                      <span style={{ fontSize: 22 }}>{node.icon}</span>
                      <div>
                        <div style={{ fontSize: 13, fontWeight: 700, color: isActive ? "var(--orange)" : "var(--brown)" }}>
                          {node.label}
                        </div>
                        <div style={{ fontSize: 11, color: "var(--brown-light)" }}>
                          {node.desc}
                        </div>
                      </div>
                      {isActive && (
                        <div
                          style={{
                            marginLeft: "auto",
                            width: 8,
                            height: 8,
                            borderRadius: "50%",
                            background: "var(--orange)",
                          }}
                          className="animate-pulse-soft"
                        />
                      )}
                    </div>
                    {i < FLOW_NODES.length - 1 && <FlowArrow />}
                  </div>
                );
              })}
            </div>

            {/* About section */}
            <div
              style={{
                marginTop: 18,
                padding: "14px",
                background: "var(--cream-dark)",
                borderRadius: 10,
                border: "1px solid var(--border)",
              }}
            >
              <h3 style={{ fontSize: 13, fontWeight: 700, color: "var(--brown)", margin: "0 0 8px" }}>
                About Expert Systems
              </h3>
              <p style={{ fontSize: 11, color: "var(--brown-mid)", margin: 0, lineHeight: 1.6 }}>
                An <strong>expert system</strong> is a classical AI technique that encodes
                domain expertise as explicit IF-THEN rules. Unlike machine learning,
                it <em>does not learn from data</em> — all knowledge is hand-crafted by
                domain experts. Key advantages: full transparency, auditable reasoning,
                and no training data required.
              </p>
            </div>
          </div>
        )}

        {/* ── RULES TAB ── */}
        {activeTab === "rules" && (
          <div className="animate-fade-in">
            <p style={{ fontSize: 12, color: "var(--brown-light)", marginTop: 0, marginBottom: 12, lineHeight: 1.5 }}>
              {KNOWLEDGE_BASE.length} rules in the knowledge base. Rules that fired
              during the last inference run are highlighted.
            </p>
            <div style={{ display: "flex", flexDirection: "column", gap: 8 }} className="stagger-children">
              {KNOWLEDGE_BASE.map((disease, i) => {
                const fired = firedIds.has(disease.id);
                return (
                  <div
                    key={disease.id}
                    className={`rule-card ${fired ? "fired" : ""}`}
                    id={`rule-card-${disease.id}`}
                    style={{
                      padding: "10px 12px",
                      background: fired ? "var(--orange-pale)" : "var(--cream-dark)",
                    }}
                  >
                    <div style={{ display: "flex", alignItems: "center", gap: 7, marginBottom: 5 }}>
                      <span
                        style={{
                          fontSize: 10,
                          fontWeight: 700,
                          color: fired ? "var(--orange)" : "var(--brown-light)",
                          letterSpacing: "0.05em",
                        }}
                      >
                        RULE {i + 1}
                      </span>
                      {fired && (
                        <span
                          style={{
                            fontSize: 10,
                            background: "var(--orange)",
                            color: "white",
                            borderRadius: 20,
                            padding: "1px 7px",
                            fontWeight: 700,
                          }}
                        >
                          FIRED ✓
                        </span>
                      )}
                      <span style={{ marginLeft: "auto", fontSize: 10, color: "var(--brown-light)", background: "white", padding: "1px 7px", borderRadius: 20, border: "1px solid var(--border)" }}>
                        {disease.category}
                      </span>
                    </div>
                    <div style={{ fontSize: 12, fontWeight: 700, color: "var(--brown)", marginBottom: 4 }}>
                      {disease.name}
                    </div>
                    <code
                      style={{
                        fontSize: 10,
                        color: fired ? "var(--brown-mid)" : "var(--brown-light)",
                        display: "block",
                        lineHeight: 1.5,
                        whiteSpace: "pre-wrap",
                        wordBreak: "break-word",
                      }}
                    >
                      {disease.rule}
                    </code>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* ── EXPLANATION / TRACE TAB ── */}
        {activeTab === "explanation" && (
          <div className="animate-fade-in">
            {!output ? (
              <div
                style={{
                  textAlign: "center",
                  padding: "40px 20px",
                  color: "var(--brown-light)",
                }}
              >
                <div style={{ fontSize: 36, marginBottom: 12 }}>📋</div>
                <p style={{ fontSize: 13, margin: 0 }}>
                  Run the inference engine to see the reasoning trace here.
                </p>
              </div>
            ) : (
              <>
                <div
                  style={{
                    padding: "10px 12px",
                    background: "var(--cream-dark)",
                    borderRadius: 8,
                    marginBottom: 12,
                    fontSize: 11,
                    color: "var(--brown-mid)",
                  }}
                >
                  <strong>Inference run</strong> · {new Date(output.timestamp).toLocaleTimeString()} ·{" "}
                  {output.selectedSymptoms.length} symptoms · {output.totalRulesFired}/{output.totalRulesChecked} rules fired
                </div>

                <div style={{ display: "flex", flexDirection: "column", gap: 8 }} className="stagger-children">
                  {output.explanation.map((entry: ExplanationEntry) => (
                    <div
                      key={entry.ruleIndex}
                      id={`trace-${entry.ruleIndex}`}
                      className="animate-slide-in"
                      style={{
                        border: `1px solid ${entry.fired ? "var(--orange)" : "var(--border)"}`,
                        borderRadius: 8,
                        padding: "10px 12px",
                        background: entry.fired ? "var(--orange-pale)" : "white",
                        opacity: entry.fired ? 1 : 0.7,
                      }}
                    >
                      <div style={{ display: "flex", alignItems: "center", gap: 6, marginBottom: 4 }}>
                        <span
                          style={{
                            fontSize: 10,
                            fontWeight: 700,
                            color: "var(--brown-light)",
                          }}
                        >
                          RULE {entry.ruleIndex}
                        </span>
                        <span
                          style={{
                            fontSize: 12,
                            fontWeight: 700,
                            color: entry.fired ? "var(--orange)" : "var(--brown)",
                          }}
                        >
                          {entry.diseaseName}
                        </span>
                        {entry.fired ? (
                          <span style={{ marginLeft: "auto", fontSize: 11, fontWeight: 700, color: "var(--green)" }}>
                            ✓ {entry.confidence}%
                          </span>
                        ) : (
                          <span style={{ marginLeft: "auto", fontSize: 11, color: "#a33" }}>
                            ✗ discarded
                          </span>
                        )}
                      </div>

                      {entry.matched.length > 0 && (
                        <div style={{ fontSize: 11, color: "var(--brown-mid)", marginBottom: 3 }}>
                          <strong>Matched:</strong>{" "}
                          {entry.matched.map((s) => label(s)).join(", ")}
                        </div>
                      )}
                      {entry.missed.length > 0 && (
                        <div style={{ fontSize: 11, color: "#a33", marginBottom: 3 }}>
                          <strong>Missing required:</strong>{" "}
                          {entry.missed.map((s) => label(s)).join(", ")}
                        </div>
                      )}

                      <div
                        style={{
                          fontSize: 10,
                          color: "var(--brown-light)",
                          marginTop: 4,
                          lineHeight: 1.4,
                          fontStyle: "italic",
                        }}
                      >
                        {entry.reason}
                      </div>
                    </div>
                  ))}
                </div>
              </>
            )}
          </div>
        )}
      </div>
    </aside>
  );
}

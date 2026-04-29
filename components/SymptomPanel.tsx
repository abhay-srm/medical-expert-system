"use client";

import { SYMPTOMS, SYMPTOM_GROUPS, SymptomGroup } from "@/lib/knowledgeBase";
import { useState } from "react";

interface Props {
  selected: Set<string>;
  onToggle: (id: string) => void;
  onRun: () => void;
  onReset: () => void;
  onRandom: () => void;
  isRunning: boolean;
}

const GROUP_ICONS: Record<SymptomGroup, string> = {
  Respiratory: "🫁",
  Systemic: "🌡️",
  Digestive: "🫃",
  Neurological: "🧠",
};

const GROUP_COLORS: Record<SymptomGroup, string> = {
  Respiratory: "#3d7a5c",
  Systemic: "#c8622a",
  Digestive: "#7a5c00",
  Neurological: "#5c3d7a",
};

export default function SymptomPanel({
  selected,
  onToggle,
  onRun,
  onReset,
  onRandom,
  isRunning,
}: Props) {
  const [openGroups, setOpenGroups] = useState<Set<SymptomGroup>>(
    new Set(SYMPTOM_GROUPS)
  );

  const toggleGroup = (g: SymptomGroup) =>
    setOpenGroups((prev) => {
      const next = new Set(prev);
      next.has(g) ? next.delete(g) : next.add(g);
      return next;
    });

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
          padding: "20px 20px 16px",
          borderBottom: "1px solid var(--border)",
          background: "var(--cream)",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 6 }}>
          <span style={{ fontSize: 20 }}>🩺</span>
          <h2 style={{ fontSize: 16, fontWeight: 700, color: "var(--brown)", margin: 0 }}>
            Symptom Selection
          </h2>
        </div>
        <p style={{ fontSize: 12, color: "var(--brown-light)", margin: 0 }}>
          Click symptoms to select/deselect. Group headers are collapsible.
        </p>

        {/* Selected count badge */}
        <div
          style={{
            marginTop: 12,
            display: "flex",
            alignItems: "center",
            gap: 8,
          }}
        >
          <div
            style={{
              background: selected.size > 0 ? "var(--orange-pale)" : "var(--cream-dark)",
              border: `1.5px solid ${selected.size > 0 ? "var(--orange)" : "var(--border)"}`,
              borderRadius: 20,
              padding: "4px 12px",
              fontSize: 12,
              fontWeight: 600,
              color: selected.size > 0 ? "var(--orange)" : "var(--brown-light)",
              transition: "all 0.2s ease",
            }}
          >
            {selected.size} symptom{selected.size !== 1 ? "s" : ""} selected
          </div>
        </div>
      </div>

      {/* Symptom groups */}
      <div style={{ flex: 1, overflowY: "auto", padding: "12px 16px" }}>
        {SYMPTOM_GROUPS.map((group) => {
          const symptoms = SYMPTOMS.filter((s) => s.group === group);
          const isOpen = openGroups.has(group);
          const selectedInGroup = symptoms.filter((s) => selected.has(s.id)).length;

          return (
            <div key={group} style={{ marginBottom: 12 }}>
              {/* Group header */}
              <button
                onClick={() => toggleGroup(group)}
                style={{
                  width: "100%",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  padding: "8px 10px",
                  borderRadius: 8,
                  border: "none",
                  background: "var(--cream-dark)",
                  cursor: "pointer",
                  marginBottom: isOpen ? 8 : 0,
                  transition: "background 0.15s",
                }}
              >
                <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                  <span style={{ fontSize: 16 }}>{GROUP_ICONS[group]}</span>
                  <span
                    style={{
                      fontSize: 13,
                      fontWeight: 700,
                      color: GROUP_COLORS[group],
                    }}
                  >
                    {group}
                  </span>
                  {selectedInGroup > 0 && (
                    <span
                      style={{
                        background: "var(--orange)",
                        color: "white",
                        borderRadius: 10,
                        padding: "1px 7px",
                        fontSize: 11,
                        fontWeight: 700,
                      }}
                    >
                      {selectedInGroup}
                    </span>
                  )}
                </div>
                <span
                  style={{
                    fontSize: 12,
                    color: "var(--brown-light)",
                    transform: isOpen ? "rotate(180deg)" : "none",
                    transition: "transform 0.2s",
                  }}
                >
                  ▼
                </span>
              </button>

              {/* Chips */}
              {isOpen && (
                <div
                  style={{
                    display: "flex",
                    flexWrap: "wrap",
                    gap: 7,
                    paddingLeft: 4,
                  }}
                  className="animate-fade-in"
                >
                  {symptoms.map((symptom) => {
                    const isSelected = selected.has(symptom.id);
                    return (
                      <button
                        key={symptom.id}
                        onClick={() => onToggle(symptom.id)}
                        className="symptom-chip"
                        style={{
                          padding: "5px 11px",
                          fontSize: 12,
                          fontWeight: isSelected ? 600 : 400,
                          color: isSelected ? "var(--orange)" : "var(--brown-mid)",
                          background: isSelected ? "var(--orange-pale)" : "white",
                          borderColor: isSelected ? "var(--orange)" : "var(--border)",
                          display: "flex",
                          alignItems: "center",
                          gap: 5,
                        }}
                        aria-pressed={isSelected}
                        id={`symptom-${symptom.id}`}
                      >
                        {isSelected && (
                          <span style={{ fontSize: 10 }}>✓</span>
                        )}
                        {symptom.label}
                      </button>
                    );
                  })}
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Action buttons */}
      <div
        style={{
          padding: "16px",
          borderTop: "1px solid var(--border)",
          display: "flex",
          flexDirection: "column",
          gap: 8,
        }}
      >
        <button
          id="run-inference-btn"
          className="btn-primary"
          onClick={onRun}
          disabled={selected.size === 0 || isRunning}
          style={{
            width: "100%",
            padding: "11px",
            fontSize: 14,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: 8,
          }}
        >
          {isRunning ? (
            <>
              <span
                className="animate-spin-slow"
                style={{ display: "inline-block", fontSize: 14 }}
              >
                ⚙
              </span>
              Running Inference…
            </>
          ) : (
            <>
              <span>▶</span> Run Inference Engine
            </>
          )}
        </button>

        <div style={{ display: "flex", gap: 8 }}>
          <button
            id="random-symptoms-btn"
            className="btn-secondary"
            onClick={onRandom}
            disabled={isRunning}
            style={{ flex: 1, padding: "9px 8px", fontSize: 12 }}
          >
            🎲 Try Random
          </button>
          <button
            id="reset-btn"
            className="btn-secondary"
            onClick={onReset}
            disabled={isRunning}
            style={{ flex: 1, padding: "9px 8px", fontSize: 12 }}
          >
            ↺ Reset
          </button>
        </div>
      </div>
    </aside>
  );
}

"use client";

import { useState, useCallback } from "react";
import SymptomPanel from "@/components/SymptomPanel";
import DiagnosisPanel from "@/components/DiagnosisPanel";
import ArchitecturePanel from "@/components/ArchitecturePanel";
import { runInference, InferenceOutput } from "@/lib/inferenceEngine";
import { RANDOM_PRESETS } from "@/lib/knowledgeBase";

export default function Home() {
  const [selected, setSelected] = useState<Set<string>>(new Set());
  const [output, setOutput] = useState<InferenceOutput | null>(null);
  const [isRunning, setIsRunning] = useState(false);
  const [flowStep, setFlowStep] = useState(0);

  const toggleSymptom = useCallback((id: string) => {
    setSelected((prev) => {
      const next = new Set(prev);
      next.has(id) ? next.delete(id) : next.add(id);
      return next;
    });
  }, []);

  const handleRun = useCallback(async () => {
    if (selected.size === 0 || isRunning) return;

    setIsRunning(true);
    setOutput(null);
    setFlowStep(0);

    // Animate flow: UI → Engine → KB → Explanation
    await delay(300);  setFlowStep(1);
    await delay(500);  setFlowStep(2);
    await delay(600);  setFlowStep(3);

    const result = runInference([...selected]);

    await delay(400);  setFlowStep(4);
    await delay(200);

    setOutput(result);
    setIsRunning(false);
  }, [selected, isRunning]);

  const handleReset = useCallback(() => {
    setSelected(new Set());
    setOutput(null);
    setFlowStep(0);
  }, []);

  const handleRandom = useCallback(() => {
    const preset = RANDOM_PRESETS[Math.floor(Math.random() * RANDOM_PRESETS.length)];
    setSelected(new Set(preset));
    setOutput(null);
    setFlowStep(0);
  }, []);

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "var(--cream)",
        display: "flex",
        flexDirection: "column",
      }}
    >
      {/* ── Header ── */}
      <header
        style={{
          borderBottom: "1px solid var(--border)",
          background: "white",
          padding: "0 24px",
          position: "sticky",
          top: 0,
          zIndex: 50,
          boxShadow: "0 1px 8px var(--shadow)",
        }}
      >
        <div
          style={{
            maxWidth: 1400,
            margin: "0 auto",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            height: 60,
          }}
        >
          {/* Logo / title */}
          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
            <div
              style={{
                width: 36,
                height: 36,
                background: "var(--orange)",
                borderRadius: 10,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: 18,
              }}
            >
              🩺
            </div>
            <div>
              <div
                style={{
                  fontSize: 18,
                  fontWeight: 800,
                  color: "var(--brown)",
                  letterSpacing: "-0.02em",
                  lineHeight: 1,
                }}
              >
                Med<span style={{ color: "var(--orange)" }}>Expert</span>
              </div>
              <div style={{ fontSize: 10, color: "var(--brown-light)", letterSpacing: "0.05em" }}>
                RULE-BASED EXPERT SYSTEM
              </div>
            </div>
          </div>

          {/* Meta chips */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 8,
              flexWrap: "wrap",
              justifyContent: "flex-end",
            }}
          >
            {[
              { icon: "📚", text: "9 Disease Rules" },
              { icon: "⚙️", text: "Inference Engine" },
              { icon: "💬", text: "Explanation Facility" },
            ].map((chip) => (
              <span
                key={chip.text}
                style={{
                  fontSize: 11,
                  fontWeight: 500,
                  color: "var(--brown-mid)",
                  background: "var(--cream-dark)",
                  border: "1px solid var(--border)",
                  borderRadius: 20,
                  padding: "4px 10px",
                  display: "flex",
                  alignItems: "center",
                  gap: 5,
                }}
              >
                {chip.icon} {chip.text}
              </span>
            ))}

            {/* NOT ML badge */}
            <span
              style={{
                fontSize: 11,
                fontWeight: 700,
                color: "var(--orange)",
                background: "var(--orange-pale)",
                border: "1.5px solid var(--orange)",
                borderRadius: 20,
                padding: "4px 10px",
              }}
            >
              🚫 NOT Machine Learning
            </span>
          </div>
        </div>
      </header>

      {/* ── Sub-header banner ── */}
      <div
        style={{
          background: "var(--orange)",
          color: "white",
          padding: "10px 24px",
          textAlign: "center",
          fontSize: 13,
        }}
        className="animate-fade-in"
      >
        <strong>AI Seminar Project</strong> · Classical AI · Knowledge Base + Inference Engine + Explanation Facility
      </div>

      {/* ── Main 3-column layout ── */}
      <main
        style={{
          flex: 1,
          maxWidth: 1400,
          margin: "0 auto",
          width: "100%",
          padding: "20px 20px 40px",
          display: "grid",
          gridTemplateColumns: "300px 1fr 300px",
          gap: 18,
          alignItems: "start",
        }}
        id="main-layout"
      >
        <SymptomPanel
          selected={selected}
          onToggle={toggleSymptom}
          onRun={handleRun}
          onReset={handleReset}
          onRandom={handleRandom}
          isRunning={isRunning}
        />

        <DiagnosisPanel
          output={output}
          isRunning={isRunning}
          hasSelected={selected.size > 0}
        />

        <ArchitecturePanel output={output} activeFlowStep={flowStep} />
      </main>

      {/* ── Footer ── */}
      <footer
        style={{
          borderTop: "1px solid var(--border)",
          background: "white",
          padding: "16px 24px",
          textAlign: "center",
          fontSize: 12,
          color: "var(--brown-light)",
        }}
      >
        MedExpert · Rule-Based Medical Expert System · Academic Demonstration ·{" "}
        <span style={{ color: "var(--orange)", fontWeight: 600 }}>
          Not ML — Pure Knowledge Engineering
        </span>
      </footer>

      {/* ── Responsive styles ── */}
      <style>{`
        @media (max-width: 1024px) {
          #main-layout {
            grid-template-columns: 1fr 1fr !important;
          }
        }
        @media (max-width: 680px) {
          #main-layout {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </div>
  );
}

function delay(ms: number) {
  return new Promise((r) => setTimeout(r, ms));
}

"use client";

import { t } from "@/lib/i18n/translations";
import type { InterfaceLanguage } from "@/types/onboarding";

export const TRANSITION_STEP_COUNT = 4;

type MatchingStageProps = {
  transitionIndex: number;
  language?: InterfaceLanguage;
};

export function MatchingStage({ transitionIndex, language }: MatchingStageProps) {
  const steps = [
    t(language, "matching.step1"),
    t(language, "matching.step2"),
    t(language, "matching.step3"),
    t(language, "matching.step4")
  ];

  const nodes = [
    { label: t(language, "matching.node.profile"), state: "done" as const },
    { label: t(language, "matching.node.eligibility"), state: nodeState(transitionIndex, 0) },
    { label: t(language, "matching.node.opportunities"), state: nodeState(transitionIndex, 1) },
    { label: t(language, "matching.node.preparation"), state: nodeState(transitionIndex, 2) },
    { label: t(language, "matching.node.supportMap"), state: nodeState(transitionIndex, 3) }
  ];

  return (
    <section className="matching-stage" aria-live="polite" aria-labelledby="matching-title">
      <div className="matching-card">
        <p className="eyebrow">{t(language, "matching.eyebrow")}</p>
        <h2 id="matching-title">{t(language, "matching.title")}</h2>

        <div className="node-progression" aria-hidden="true">
          {nodes.map((node, index) => (
            <div className="node-progression-item" data-state={node.state} key={node.label}>
              <div className="node-circle">{node.state === "done" ? "✓" : index + 1}</div>
              <span className="node-label">{node.label}</span>
              {index < nodes.length - 1 && <div className="node-connector" />}
            </div>
          ))}
        </div>

        <div className="transition-list">
          {steps.map((step, index) => (
            <div
              className="transition-step"
              data-state={
                index < transitionIndex ? "done" : index === transitionIndex ? "active" : "waiting"
              }
              key={`step-${index}`}
            >
              <span className="step-dot" aria-hidden="true" />
              <span>{step}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function nodeState(transitionIndex: number, stepIndex: number): "done" | "active" | "waiting" {
  if (transitionIndex > stepIndex) {
    return "done";
  }

  if (transitionIndex === stepIndex) {
    return "active";
  }

  return "waiting";
}

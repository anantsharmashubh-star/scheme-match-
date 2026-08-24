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

  return (
    <section className="matching-stage" aria-live="polite" aria-labelledby="matching-title">
      <div className="matching-card">
        <p className="eyebrow">{t(language, "matching.eyebrow")}</p>
        <h2 id="matching-title">{t(language, "matching.title")}</h2>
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

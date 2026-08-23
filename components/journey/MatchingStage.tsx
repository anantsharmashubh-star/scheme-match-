"use client";

export const transitionSteps = [
  "Understanding your situation",
  "Checking available support paths",
  "Finding what you may need to prepare",
  "Your path is ready"
];

type MatchingStageProps = {
  transitionIndex: number;
};

export function MatchingStage({ transitionIndex }: MatchingStageProps) {
  return (
    <section className="matching-stage" aria-live="polite" aria-labelledby="matching-title">
      <div className="matching-card">
        <p className="eyebrow">Building your path</p>
        <h2 id="matching-title">Turning the profile into a support map</h2>
        <div className="transition-list">
          {transitionSteps.map((step, index) => (
            <div
              className="transition-step"
              data-state={
                index < transitionIndex ? "done" : index === transitionIndex ? "active" : "waiting"
              }
              key={step}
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

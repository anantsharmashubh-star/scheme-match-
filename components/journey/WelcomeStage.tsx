"use client";

import type { StudentProfile } from "@/types/student";

type WelcomeStageProps = {
  syntheticStudents: StudentProfile[];
  onBegin: () => void;
  onChooseSample: (student: StudentProfile) => void;
};

export function WelcomeStage({ syntheticStudents, onBegin, onChooseSample }: WelcomeStageProps) {
  return (
    <section className="welcome-grid" aria-labelledby="welcome-title">
      <div className="welcome-copy">
        <p className="brand-kicker">SchemeMatch</p>
        <h1 id="welcome-title">
          Your next step after school shouldn't depend on knowing government jargon.
        </h1>
        <p className="lead">
          Tell us about the student. We'll map the education support worth exploring.
        </p>
        <div className="welcome-actions">
          <button className="primary-action" type="button" onClick={onBegin}>
            Build my support map
          </button>
          <div className="sample-row" aria-label="Synthetic profile shortcuts">
            {syntheticStudents.slice(0, 3).map((student) => (
              <button
                className="sample-pill"
                type="button"
                key={student.id}
                onClick={() => onChooseSample(student)}
              >
                Try {student.name.replace(" Demo", "")}
              </button>
            ))}
          </div>
        </div>
        <p className="trust-statement">
          Prototype • Synthetic data • Not affiliated with or approved by any government body
        </p>
      </div>

      <SupportMapPreview />
    </section>
  );
}

function SupportMapPreview() {
  return (
    <div className="map-preview" aria-label="Preview of future Support Map">
      <div className="preview-header">
        <span>Your path</span>
        <span>Demo preview</span>
      </div>
      <div className="map-rail">
        <div className="map-node active">
          <strong>Profile</strong>
          <small>Safe student context</small>
        </div>
        <div className="map-node">
          <strong>Opportunities</strong>
          <small>Strong match, needs verification</small>
        </div>
        <div className="map-node">
          <strong>Preparation</strong>
          <small>Missing documents and next steps</small>
        </div>
      </div>
      <div className="preview-card">
        <span className="status-chip">Future Support Map</span>
        <p>Why this may match</p>
        <div className="preview-lines">
          <span />
          <span />
          <span />
        </div>
      </div>
    </div>
  );
}

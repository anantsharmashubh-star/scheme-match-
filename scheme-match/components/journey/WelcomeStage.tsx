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
      <HeroDecoration />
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
                <span className="sample-pill-dot" aria-hidden="true" />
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

function HeroDecoration() {
  return (
    <svg
      className="hero-decoration"
      width="360"
      height="360"
      viewBox="0 0 360 360"
      fill="none"
      aria-hidden="true"
    >
      <circle cx="300" cy="46" r="2.5" fill="#277462" opacity="0.5" />
      <circle cx="326" cy="80" r="2.5" fill="#d99524" opacity="0.5" />
      <circle cx="272" cy="90" r="2.5" fill="#2f6fa8" opacity="0.45" />
      <circle cx="316" cy="128" r="2.5" fill="#7a5ea8" opacity="0.4" />
      <path
        d="M240 60 C 280 40, 320 70, 300 120 S 340 200, 300 230"
        stroke="#277462"
        strokeOpacity="0.25"
        strokeWidth="1.4"
        strokeDasharray="1 9"
        strokeLinecap="round"
      />
      <path
        d="M255 150 C 290 160, 300 200, 270 220"
        stroke="#d99524"
        strokeOpacity="0.3"
        strokeWidth="1.4"
        strokeDasharray="1 9"
        strokeLinecap="round"
      />
      <circle cx="252" cy="200" r="34" stroke="#2f6fa8" strokeOpacity="0.18" strokeWidth="1.4" />
    </svg>
  );
}

function SupportMapPreview() {
  return (
    <div className="map-preview" aria-label="Preview of future Support Map">
      <div className="preview-header">
        <span>Your path</span>
        <span>Preview</span>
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
        <span className="status-chip">Your Support Map</span>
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

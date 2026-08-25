"use client";

import { useEffect, useMemo, useState, type CSSProperties } from "react";
import Link from "next/link";
import {
  buildSyntheticProfile,
  getSyntheticStudents,
  seedDraftFromStudent,
  storeDraft
} from "@/lib/support-map/demo-profile";
import {
  buildSupportMap,
  type SupportMapGroupId,
  type SupportMapOpportunity
} from "@/lib/support-map/matching";
import type { EducationLevel, StudentCategory, StudentProfile } from "@/types/student";

type Stage = "welcome" | "profile" | "matching" | "support-map";

type ProfileDraft = {
  state?: string;
  educationLevel?: EducationLevel;
  currentClassOrYear?: string;
  institutionType?: StudentProfile["institutionType"];
  annualFamilyIncome?: number;
  marksPercentage?: number;
  category?: StudentCategory;
  courseField?: string;
};

type Option<T extends string | number> = {
  label: string;
  value: T;
  detail?: string;
};

type Question =
  | {
      id: keyof ProfileDraft;
      eyebrow: string;
      title: string;
      helper: string;
      options: Option<string | number>[];
    }
  | {
      id: "summary";
      eyebrow: string;
      title: string;
      helper: string;
      options: [];
    };

const syntheticStudents = getSyntheticStudents();

const supportMapGroups: {
  id: SupportMapGroupId;
  label: string;
  note: string;
}[] = [
  {
    id: "strong_match",
    label: "Strong match",
    note: "Worth exploring first based on the information provided."
  },
  {
    id: "needs_verification",
    label: "Needs verification",
    note: "Promising, but one or more details need checking."
  },
  {
    id: "prepare_for_later",
    label: "Prepare for later",
    note: "Useful to keep on the path while gathering information."
  },
  {
    id: "not_currently_a_match",
    label: "Not currently a match",
    note: "Shown when the reason helps explain the path."
  }
];

const questions: Question[] = [
  {
    id: "state",
    eyebrow: "Location",
    title: "Where is the student currently studying?",
    helper: "This helps narrow state-specific support paths without collecting address details.",
    options: [
      { label: "Maharashtra", value: "Maharashtra", detail: "Includes Pune, Mumbai, Nagpur" },
      { label: "Karnataka", value: "Karnataka", detail: "Includes Bengaluru, Mysuru" },
      { label: "Rajasthan", value: "Rajasthan", detail: "Includes Jaipur, Jodhpur" },
      { label: "Tamil Nadu", value: "Tamil Nadu", detail: "Includes Chennai, Coimbatore" }
    ]
  },
  {
    id: "educationLevel",
    eyebrow: "Current stage",
    title: "What stage best describes them right now?",
    helper: "Use the closest fit. This is for demo matching only.",
    options: [
      { label: "School", value: "school", detail: "Class 9 to 12" },
      { label: "Undergraduate", value: "undergraduate", detail: "College degree or diploma" },
      { label: "Postgraduate", value: "postgraduate", detail: "Master's or equivalent" },
      { label: "Vocational", value: "vocational", detail: "Skills or training program" }
    ]
  },
  {
    id: "currentClassOrYear",
    eyebrow: "Class or year",
    title: "Which class or year are they in?",
    helper: "A broad answer is enough for this prototype.",
    options: [
      { label: "Class 10", value: "Class 10" },
      { label: "Class 11", value: "Class 11" },
      { label: "Class 12", value: "Class 12" },
      { label: "College Year 1", value: "Year 1" },
      { label: "College Year 2", value: "Year 2" },
      { label: "College Year 3+", value: "Year 3+" }
    ]
  },
  {
    id: "institutionType",
    eyebrow: "Institution",
    title: "What type of institution do they attend?",
    helper: "Some opportunities depend on institution type or verification.",
    options: [
      { label: "Government", value: "government" },
      { label: "Aided", value: "aided" },
      { label: "Private", value: "private" },
      { label: "Open schooling", value: "open" }
    ]
  },
  {
    id: "annualFamilyIncome",
    eyebrow: "Income range",
    title: "What is the approximate annual family income range?",
    helper: "Choose a range. Do not enter bank, tax, PAN, or payment details.",
    options: [
      { label: "Below Rs 1.8L", value: 150000 },
      { label: "Rs 1.8L to Rs 2.5L", value: 220000 },
      { label: "Rs 2.5L to Rs 5L", value: 400000 },
      { label: "Above Rs 5L", value: 650000 },
      { label: "Not sure", value: 0, detail: "We'll mark this as needing verification" }
    ]
  },
  {
    id: "marksPercentage",
    eyebrow: "Academic signal",
    title: "How would you describe recent academic performance?",
    helper: "This is used only for deterministic demo rules and readiness notes.",
    options: [
      { label: "Above 75%", value: 78 },
      { label: "60% to 75%", value: 66 },
      { label: "50% to 60%", value: 55 },
      { label: "Below 50%", value: 45 },
      { label: "Not available", value: 0 }
    ]
  },
  {
    id: "category",
    eyebrow: "Relevant context",
    title: "Is there a category that may be relevant?",
    helper: "Skip anything that does not apply. No identity document is requested.",
    options: [
      { label: "General", value: "general" },
      { label: "SC", value: "sc" },
      { label: "ST", value: "st" },
      { label: "OBC", value: "obc" },
      { label: "EWS", value: "ews" },
      { label: "Minority", value: "minority" },
      { label: "Prefer not to say", value: "other" }
    ]
  },
  {
    id: "courseField",
    eyebrow: "Next step",
    title: "What path are they hoping to move toward?",
    helper: "This helps SchemeMatch prepare the future Support Map around the student's direction.",
    options: [
      { label: "Engineering or technology", value: "engineering" },
      { label: "Computer science", value: "computer science" },
      { label: "Science or mathematics", value: "science" },
      { label: "Commerce", value: "commerce" },
      { label: "Arts or humanities", value: "humanities" },
      { label: "Still deciding", value: "undecided" }
    ]
  },
  {
    id: "summary",
    eyebrow: "Ready",
    title: "Build the first version of your support map?",
    helper: "We'll use only this safe demo profile information to prepare the matching transition.",
    options: []
  }
];

const transitionSteps = [
  "Understanding your situation",
  "Checking available opportunities",
  "Finding what you need to prepare",
  "Your support map is ready"
];

export default function Home() {
  const [stage, setStage] = useState<Stage>("welcome");
  const [questionIndex, setQuestionIndex] = useState(0);
  const [draft, setDraft] = useState<ProfileDraft>(() =>
    seedDraftFromStudent(syntheticStudents[0])
  );
  const [transitionIndex, setTransitionIndex] = useState(0);

  const question = questions[questionIndex];
  const progress = Math.round(((questionIndex + 1) / questions.length) * 100);

  const selectedSample = useMemo(() => {
    return syntheticStudents.find((student) => student.state === draft.state) ?? syntheticStudents[0];
  }, [draft.state]);

  useEffect(() => {
    if (stage !== "matching") {
      return;
    }

    setTransitionIndex(0);
    const timers = transitionSteps.map((_, index) =>
      window.setTimeout(() => {
        setTransitionIndex(index);
      }, index * 850)
    );
    storeDraft(draft);
    const doneTimer = window.setTimeout(() => {
      setStage("support-map");
    }, transitionSteps.length * 850 + 350);

    return () => {
      timers.forEach(window.clearTimeout);
      window.clearTimeout(doneTimer);
    };
  }, [draft, stage]);

  function beginProfile() {
    setStage("profile");
    setQuestionIndex(0);
  }

  function restart() {
    setDraft(seedDraftFromStudent(syntheticStudents[0]));
    setQuestionIndex(0);
    setTransitionIndex(0);
    setStage("welcome");
  }

  function chooseSample(student: StudentProfile) {
    setDraft(seedDraftFromStudent(student));
    setStage("profile");
    setQuestionIndex(0);
  }

  function answer(value: string | number) {
    if (question.id === "summary") {
      return;
    }

    setDraft((current) => ({
      ...current,
      [question.id]: normalizeAnswer(question.id, value)
    }));

    if (questionIndex < questions.length - 1) {
      setQuestionIndex((current) => current + 1);
    }
  }

  function goBack() {
    if (questionIndex > 0) {
      setQuestionIndex((current) => current - 1);
      return;
    }

    setStage("welcome");
  }

  return (
    <main className="shell">
      <div className="ambient ambient-one" aria-hidden="true" />
      <div className="ambient ambient-two" aria-hidden="true" />

      {stage === "welcome" && (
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
              <button className="primary-action" type="button" onClick={beginProfile}>
                Build my support map
              </button>
              <div className="sample-row" aria-label="Synthetic profile shortcuts">
                {syntheticStudents.slice(0, 3).map((student) => (
                  <button
                    className="sample-pill"
                    type="button"
                    key={student.id}
                    onClick={() => chooseSample(student)}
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
      )}

      {stage === "profile" && (
        <section className="profile-stage" aria-labelledby="profile-title">
          <div className="topbar">
            <button className="text-button" type="button" onClick={goBack}>
              Back
            </button>
            <button className="text-button" type="button" onClick={restart}>
              Restart
            </button>
          </div>

          <div className="progress-wrap" aria-label={`Profile progress ${progress}%`}>
            <div className="progress-meta">
              <span>Student profile</span>
              <span>{questionIndex + 1} of {questions.length}</span>
            </div>
            <div className="progress-track">
              <div className="progress-fill" style={{ width: `${progress}%` }} />
            </div>
          </div>

          <div className="question-card">
            <p className="eyebrow">{question.eyebrow}</p>
            <h2 id="profile-title">{question.title}</h2>
            <p className="helper">{question.helper}</p>

            {question.id !== "summary" ? (
              <div className="option-grid">
                {question.options.map((option) => {
                  const selected = getAnswerValue(draft, question.id) === option.value;

                  return (
                    <button
                      className="option-card"
                      data-selected={selected}
                      type="button"
                      key={`${question.id}-${option.value}`}
                      onClick={() => answer(option.value)}
                    >
                      <span>{option.label}</span>
                      {option.detail && <small>{option.detail}</small>}
                    </button>
                  );
                })}
              </div>
            ) : (
              <ProfileSummary draft={draft} selectedSample={selectedSample} />
            )}

            <div className="question-footer">
              <button className="secondary-action" type="button" onClick={goBack}>
                Back
              </button>
              {question.id === "summary" ? (
                <button
                  className="primary-action"
                  type="button"
                  onClick={() => setStage("matching")}
                >
                  Build my support map →
                </button>
              ) : (
                <button
                  className="secondary-action"
                  type="button"
                  onClick={() =>
                    setQuestionIndex((current) => Math.min(current + 1, questions.length - 1))
                  }
                >
                  Skip for now
                </button>
              )}
            </div>
          </div>

          <p className="privacy-note">
            We will never ask for Aadhaar, PAN, OTP, bank details, passwords, or real documents in
            this prototype.
          </p>
        </section>
      )}

      {stage === "matching" && (
        <section className="matching-stage" aria-live="polite" aria-labelledby="matching-title">
          <div className="matching-card">
            <p className="eyebrow">Building your path</p>
            <h2 id="matching-title">Turning the profile into a support map</h2>
            <div className="transition-list">
              {transitionSteps.map((step, index) => (
                <div
                  className="transition-step"
                  data-state={
                    index < transitionIndex
                      ? "done"
                      : index === transitionIndex
                        ? "active"
                        : "waiting"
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
      )}

      {stage === "support-map" && <SupportMap draft={draft} onRestart={restart} />}
    </main>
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

function ProfileSummary({
  draft,
  selectedSample
}: {
  draft: ProfileDraft;
  selectedSample: StudentProfile;
}) {
  const rows = [
    ["State", draft.state],
    ["Stage", labelFor(draft.educationLevel)],
    ["Class / year", draft.currentClassOrYear],
    ["Institution", labelFor(draft.institutionType)],
    ["Income range", incomeLabel(draft.annualFamilyIncome)],
    ["Performance", marksLabel(draft.marksPercentage)],
    ["Category", labelFor(draft.category)],
    ["Next step", labelFor(draft.courseField)]
  ];

  return (
    <div className="summary-grid">
      {rows.map(([label, value]) => (
        <div className="summary-item" key={label}>
          <span>{label}</span>
          <strong>{value || "Not sure yet"}</strong>
        </div>
      ))}
      <div className="summary-note">
        Based on a synthetic profile style similar to {selectedSample.name}. No real identity data
        is used.
      </div>
    </div>
  );
}

function normalizeAnswer(id: keyof ProfileDraft, value: string | number) {
  if ((id === "annualFamilyIncome" || id === "marksPercentage") && value === 0) {
    return undefined;
  }

  return value;
}

function getAnswerValue(draft: ProfileDraft, id: keyof ProfileDraft) {
  return draft[id];
}

function labelFor(value?: string) {
  if (!value) {
    return undefined;
  }

  return value
    .split("_")
    .join(" ")
    .replace(/\b\w/g, (letter) => letter.toUpperCase());
}

function incomeLabel(value?: number) {
  if (!value) {
    return undefined;
  }

  if (value <= 180000) {
    return "Below Rs 1.8L";
  }

  if (value <= 250000) {
    return "Rs 1.8L to Rs 2.5L";
  }

  if (value <= 500000) {
    return "Rs 2.5L to Rs 5L";
  }

  return "Above Rs 5L";
}

function marksLabel(value?: number) {
  if (!value) {
    return undefined;
  }

  if (value >= 75) {
    return "Above 75%";
  }

  if (value >= 60) {
    return "60% to 75%";
  }

  if (value >= 50) {
    return "50% to 60%";
  }

  return "Below 50%";
}

function SupportMap({
  draft,
  onRestart
}: {
  draft: ProfileDraft;
  onRestart: () => void;
}) {
  const student = buildSyntheticProfile(draft);
  const opportunities = buildSupportMap(student);
  const visibleGroups = supportMapGroups
    .map((group) => ({
      ...group,
      opportunities: opportunities.filter((item) => item.groupId === group.id)
    }))
    .filter((group) => {
      if (group.id === "not_currently_a_match") {
        return group.opportunities.length > 0;
      }

      return true;
    });

  return (
    <section className="support-map-stage" aria-labelledby="support-map-title">
      <div className="support-map-hero">
        <div>
          <p className="brand-kicker">SchemeMatch</p>
          <h1 id="support-map-title">Your path to education support</h1>
          <p className="lead">
            We found opportunities worth exploring based on the information you provided.
          </p>
        </div>
        <div className="path-summary" aria-label="Demo profile summary">
          <span>Demo student profile</span>
          <strong>{student.state}</strong>
          <small>
            {labelFor(student.educationLevel)} • {incomeLabel(student.annualFamilyIncome) ?? "Income needs verification"}
          </small>
          <button className="text-button" type="button" onClick={onRestart}>
            Restart
          </button>
        </div>
      </div>

      <div className="support-path" aria-label="Personalized opportunity pathway">
        {visibleGroups.map((group, groupIndex) => (
          <section className="path-group" key={group.id} aria-labelledby={`${group.id}-title`}>
            <div className="path-group-marker" aria-hidden="true">
              <span>{groupIndex + 1}</span>
            </div>
            <div className="path-group-content">
              <div className="path-group-heading">
                <div>
                  <h2 id={`${group.id}-title`}>{group.label}</h2>
                  <p>{group.note}</p>
                </div>
                <span>{group.opportunities.length} demo</span>
              </div>

              {group.opportunities.length > 0 ? (
                <div className="opportunity-grid">
                  {group.opportunities.map((opportunity, index) => (
                    <OpportunityCard
                      opportunity={opportunity}
                      key={opportunity.scheme.id}
                      index={index}
                    />
                  ))}
                </div>
              ) : (
                <div className="empty-path-card">
                  No demo opportunities currently sit in this part of the path.
                </div>
              )}
            </div>
          </section>
        ))}
      </div>

      <p className="privacy-note">
        Prototype • Synthetic data • Not affiliated with or approved by any government body.
        Results are deterministic demo guidance, not official eligibility.
      </p>
    </section>
  );
}

function OpportunityCard({
  opportunity,
  index
}: {
  opportunity: SupportMapOpportunity;
  index: number;
}) {
  const { scheme, result } = opportunity;

  return (
    <Link
      className="opportunity-card"
      data-status={result.status}
      href={`/scheme/${scheme.id}`}
      style={{ "--stagger": `${index * 70}ms` } as CSSProperties}
    >
      <div className="opportunity-topline">
        <span className="status-chip">{opportunity.statusLabel}</span>
        <span className="deadline-chip">{result.deadlineLabel}</span>
      </div>
      <div>
        <h3>{scheme.title}</h3>
        <p className="provider">{scheme.providerName}</p>
      </div>
      <p className="benefit-summary">{scheme.benefitSummary}</p>

      <div className="card-section">
        <strong>Why this is on your path</strong>
        <ul>
          {opportunity.reasons.map((reason) => (
            <li key={reason}>{reason}</li>
          ))}
        </ul>
      </div>

      {opportunity.attentionItems.length > 0 && (
        <div className="attention-strip">
          <strong>Needs attention</strong>
          <span>{opportunity.attentionItems.slice(0, 2).join(" • ")}</span>
        </div>
      )}

      <div className="next-action-row">
        <span>{opportunity.nextAction}</span>
        <span aria-hidden="true">→</span>
      </div>
    </Link>
  );
}

"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import {
  buildSyntheticProfile,
  readStoredDraft,
  seedDraftFromStudent,
  getSyntheticStudents,
  type SafeProfileDraft
} from "@/lib/support-map/demo-profile";
import { findScheme, statusLabelFor } from "@/lib/support-map/matching";
import { eligibilityEngine } from "@/lib/eligibility/engine";
import type { Requirement } from "@/types/scheme";

const applicationSteps = [
  "Prepare",
  "Review",
  "Mock submit",
  "Simulated status"
];

export default function SchemeDetailPage() {
  const params = useParams<{ schemeId: string }>();
  const schemeId = params.schemeId;
  const scheme = findScheme(schemeId);
  const [draft, setDraft] = useState<SafeProfileDraft>(() =>
    seedDraftFromStudent(getSyntheticStudents()[0])
  );

  useEffect(() => {
    const stored = readStoredDraft();

    if (stored) {
      setDraft(stored);
    }
  }, []);

  const student = useMemo(() => buildSyntheticProfile(draft), [draft]);
  const result = useMemo(() => {
    if (!scheme) {
      return undefined;
    }

    return eligibilityEngine.evaluate({ student, scheme });
  }, [scheme, student]);

  if (!scheme || !result) {
    return (
      <main className="shell">
        <section className="detail-stage">
          <div className="detail-panel">
            <p className="eyebrow">Not found</p>
            <h1>We could not find that demo opportunity.</h1>
            <Link className="secondary-action inline-link-button" href="/">
              Return to SchemeMatch
            </Link>
          </div>
        </section>
      </main>
    );
  }

  const needsAttention = [...result.failedRules, ...result.uncertainRules];
  const nextStep = result.nextSteps[0]?.title ?? "Review requirements and prepare";

  return (
    <main className="shell">
      <section className="detail-stage" aria-labelledby="scheme-title">
        <div className="detail-nav">
          <Link className="text-button inline-link-button" href="/">
            Back to path
          </Link>
          <span>Mock opportunity detail</span>
        </div>

        <div className="scheme-detail-hero">
          <div>
            <p className="brand-kicker">SchemeMatch</p>
            <h1 id="scheme-title">{scheme.title}</h1>
            <p className="lead">
              Based on the information provided, you appear to meet the listed criteria
              where the deterministic rules pass. This is not an official eligibility
              decision.
            </p>
          </div>
          <div className="detail-status-card" data-status={result.status}>
            <span className="status-chip">{statusLabelFor(result.status)}</span>
            <strong>{scheme.providerName}</strong>
            <small>{scheme.benefitSummary}</small>
            <small>{result.deadlineLabel}</small>
          </div>
        </div>

        <div className="detail-grid">
          <DetailSection title="Why You Match" eyebrow="Deterministic rules">
            {result.passedRules.length > 0 ? (
              <ul className="rule-list">
                {result.passedRules.map((rule) => (
                  <li key={rule.ruleId}>
                    <span className="rule-icon pass" aria-hidden="true" />
                    <span>{rule.reason}</span>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="muted-copy">
                No matching criteria have been confirmed from the current demo profile.
              </p>
            )}
          </DetailSection>

          <DetailSection title="What Needs Attention" eyebrow="Check before preparing">
            {needsAttention.length > 0 || result.missingRequirements.length > 0 ? (
              <ul className="rule-list">
                {needsAttention.map((rule) => (
                  <li key={rule.ruleId}>
                    <span className="rule-icon attention" aria-hidden="true" />
                    <span>{rule.reason}</span>
                  </li>
                ))}
                {result.missingRequirements.map((requirement) => (
                  <li key={requirement.id}>
                    <span className="rule-icon attention" aria-hidden="true" />
                    <span>Missing demo requirement: {requirement.label}</span>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="muted-copy">
                No blockers are visible in the current deterministic demo result.
              </p>
            )}
          </DetailSection>

          <DetailSection title="Your Next Step" eyebrow="Action">
            <div className="next-step-card">
              <strong>{nextStep}</strong>
              <p>
                Use this as preparation guidance only. Mock submission and status
                tracking are simulated prototype features.
              </p>
            </div>
          </DetailSection>

          <DetailSection title="Requirements" eyebrow="Mock checklist">
            <div className="requirement-list">
              {scheme.requirements.map((requirement) => (
                <RequirementRow
                  key={requirement.id}
                  requirement={requirement}
                  missing={result.missingRequirements.some(
                    (item) => item.id === requirement.id
                  )}
                />
              ))}
            </div>
          </DetailSection>
        </div>

        <section className="application-path" aria-labelledby="application-path-title">
          <div>
            <p className="eyebrow">Mock functionality</p>
            <h2 id="application-path-title">Application path</h2>
          </div>
          <div className="application-steps">
            {applicationSteps.map((step, index) => (
              <div className="application-step" key={step}>
                <span>{index + 1}</span>
                <strong>{step}</strong>
                <small>
                  {index < 2
                    ? "Preparation workspace"
                    : "Simulated prototype flow"}
                </small>
              </div>
            ))}
          </div>
          <p className="privacy-note">
            DEMO DATA ONLY. No real government system is contacted, no real
            documents are uploaded, and no official submission is made.
          </p>
        </section>
      </section>
    </main>
  );
}

function DetailSection({
  eyebrow,
  title,
  children
}: {
  eyebrow: string;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section className="detail-panel">
      <p className="eyebrow">{eyebrow}</p>
      <h2>{title}</h2>
      {children}
    </section>
  );
}

function RequirementRow({
  requirement,
  missing
}: {
  requirement: Requirement;
  missing: boolean;
}) {
  return (
    <div className="requirement-row" data-missing={missing}>
      <span className="requirement-check" aria-hidden="true" />
      <div>
        <strong>{requirement.label}</strong>
        <small>
          {requirement.mandatory ? "Required" : "Optional"} • Mock checklist item
        </small>
      </div>
    </div>
  );
}

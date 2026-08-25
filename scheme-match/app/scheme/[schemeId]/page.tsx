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
import { readStoredLanguage } from "@/lib/onboarding/language-storage";
import { findScheme } from "@/lib/support-map/matching";
import { eligibilityEngine } from "@/lib/eligibility/engine";
import { statusLabel, t } from "@/lib/i18n/translations";
import { BenefitIcon } from "@/components/icons/Icons";
import type { InterfaceLanguage } from "@/types/onboarding";
import type { Requirement } from "@/types/scheme";

export default function SchemeDetailPage() {
  const params = useParams<{ schemeId: string }>();
  const schemeId = params.schemeId;
  const scheme = findScheme(schemeId);
  const [draft, setDraft] = useState<SafeProfileDraft>(() =>
    seedDraftFromStudent(getSyntheticStudents()[0])
  );
  const [language, setLanguage] = useState<InterfaceLanguage | undefined>(undefined);

  useEffect(() => {
    const stored = readStoredDraft();

    if (stored) {
      setDraft(stored);
    }

    setLanguage(readStoredLanguage());
  }, []);

  const student = useMemo(() => buildSyntheticProfile(draft), [draft]);
  const result = useMemo(() => {
    if (!scheme) {
      return undefined;
    }

    return eligibilityEngine.evaluate({ student, scheme });
  }, [scheme, student]);

  const applicationSteps = [
    { key: "prepare", label: t(language, "detail.applicationStep.prepare") },
    { key: "review", label: t(language, "detail.applicationStep.review") },
    { key: "mockSubmit", label: t(language, "detail.applicationStep.mockSubmit") },
    { key: "simulatedStatus", label: t(language, "detail.applicationStep.simulatedStatus") }
  ];

  if (!scheme || !result) {
    return (
      <main className="shell">
        <section className="detail-stage">
          <div className="detail-panel">
            <p className="eyebrow">{t(language, "detail.notFoundEyebrow")}</p>
            <h1>{t(language, "detail.notFoundTitle")}</h1>
            <Link className="secondary-action inline-link-button" href="/">
              {t(language, "nav.returnToSchemeMatch")}
            </Link>
          </div>
        </section>
      </main>
    );
  }

  const needsAttention = [...result.failedRules, ...result.uncertainRules];
  const nextStep = result.nextSteps[0]?.title ?? t(language, "detail.nextStepGuidance");

  return (
    <main className="shell">
      <section className="detail-stage" aria-labelledby="scheme-title">
        <div className="detail-nav">
          <Link className="text-button inline-link-button" href="/">
            {t(language, "nav.backToPath")}
          </Link>
          <span>{t(language, "detail.opportunityDetailLabel")}</span>
        </div>

        <div className="scheme-detail-hero" data-treatment="hero-overlap">
          <div>
            <p className="brand-kicker">SchemeMatch</p>
            <h1 id="scheme-title">{scheme.title}</h1>
            <p className="lead">{t(language, "detail.leadText")}</p>
          </div>
          <div className="detail-status-card" data-status={result.status}>
            <span className="category-badge" aria-hidden="true">
              <BenefitIcon type={scheme.benefitType} />
            </span>
            <span className="status-chip">{statusLabel(language, result.status)}</span>
            <strong>{scheme.providerName}</strong>
            <small>{scheme.benefitSummary}</small>
            <small>{result.deadlineLabel}</small>
          </div>
        </div>

        <DetailSection
          title={t(language, "detail.whatThisOffersTitle")}
          eyebrow={t(language, "detail.whatThisOffersEyebrow")}
        >
          <p className="muted-copy">{scheme.description}</p>
        </DetailSection>

        <div className="detail-grid">
          <DetailSection
            title={t(language, "detail.whyYouMatch")}
            eyebrow={t(language, "detail.deterministicRulesEyebrow")}
          >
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
              <p className="muted-copy">{t(language, "detail.noRulesConfirmed")}</p>
            )}
          </DetailSection>

          <DetailSection
            title={t(language, "detail.whatNeedsAttention")}
            eyebrow={t(language, "detail.checkBeforePreparingEyebrow")}
          >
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
                    <span>
                      {t(language, "detail.missingPrefix")} {requirement.label}
                    </span>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="muted-copy">{t(language, "detail.noBlockers")}</p>
            )}
          </DetailSection>

          <DetailSection
            title={t(language, "detail.requirementsTitle")}
            eyebrow={t(language, "detail.mockChecklistEyebrow")}
          >
            <div className="requirement-list">
              {scheme.requirements.map((requirement) => (
                <RequirementRow
                  key={requirement.id}
                  requirement={requirement}
                  missing={result.missingRequirements.some((item) => item.id === requirement.id)}
                  language={language}
                />
              ))}
            </div>
          </DetailSection>

          <DetailSection title={t(language, "detail.yourNextStep")} eyebrow={t(language, "detail.actionEyebrow")}>
            <div className="next-step-card">
              <strong>{nextStep}</strong>
              <p>{t(language, "detail.nextStepGuidance")}</p>
            </div>
          </DetailSection>
        </div>

        <section className="application-path" aria-labelledby="application-path-title">
          <div>
            <p className="eyebrow">{t(language, "detail.mockFunctionalityEyebrow")}</p>
            <h2 id="application-path-title">{t(language, "detail.applicationPathTitle")}</h2>
          </div>
          <div className="application-steps">
            {applicationSteps.map((step, index) => (
              <div className="application-step" key={step.key}>
                <span>{index + 1}</span>
                <strong>{step.label}</strong>
                <small>
                  {index < 2
                    ? t(language, "detail.preparationWorkspace")
                    : t(language, "detail.simulatedFlow")}
                </small>
              </div>
            ))}
          </div>
          <p className="privacy-note">{t(language, "detail.footerPrivacyNote")}</p>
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
  missing,
  language
}: {
  requirement: Requirement;
  missing: boolean;
  language?: InterfaceLanguage;
}) {
  return (
    <div className="requirement-row" data-missing={missing}>
      <span className="requirement-check" aria-hidden="true" />
      <div>
        <strong>{requirement.label}</strong>
        <small>
          {requirement.mandatory ? t(language, "detail.required") : t(language, "detail.optional")} •{" "}
          {t(language, "detail.checklistItemSuffix")}
        </small>
      </div>
    </div>
  );
}

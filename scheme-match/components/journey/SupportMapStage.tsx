"use client";

import {
  buildSupportMap,
  hasLimitedCoverage,
  type SupportMapGroupId
} from "@/lib/support-map/matching";
import { incomeRangeForValue } from "@/lib/onboarding/profile";
import { incomeRangeOptions, labelForValue } from "@/lib/onboarding/options";
import { OpportunityCard } from "@/components/scheme/OpportunityCard";
import { AlertIcon, EmptyPathIcon } from "@/components/icons/Icons";
import { t, type TranslationKey } from "@/lib/i18n/translations";
import type { InterfaceLanguage } from "@/types/onboarding";
import type { StudentProfile } from "@/types/student";

const groupIds: SupportMapGroupId[] = [
  "strong_match",
  "needs_verification",
  "prepare_for_later",
  "not_currently_a_match"
];

type SupportMapStageProps = {
  student: StudentProfile;
  onRestart: () => void;
  onEditProfile: () => void;
  language?: InterfaceLanguage;
};

export function SupportMapStage({ student, onRestart, onEditProfile, language }: SupportMapStageProps) {
  const opportunities = buildSupportMap(student);
  const lowCoverage = hasLimitedCoverage(opportunities);
  const visibleGroups = groupIds
    .map((id) => ({
      id,
      label: t(language, `group.${id}.label` as TranslationKey),
      note: t(language, `group.${id}.note` as TranslationKey),
      opportunities: opportunities.filter((item) => item.groupId === id)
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
          <h1 id="support-map-title">{t(language, "supportMap.title")}</h1>
          <p className="lead">{t(language, "supportMap.lead")}</p>
        </div>
        <div className="path-summary" aria-label={t(language, "supportMap.yourProfileLabel")}>
          <span>{t(language, "supportMap.yourProfileLabel")}</span>
          <strong>{student.state}</strong>
          <small>
            {labelFor(student.educationLevel)} •{" "}
            {labelForValue(incomeRangeOptions, incomeRangeForValue(student.annualFamilyIncome)) ??
              "Income needs verification"}
          </small>
          <button className="text-button" type="button" onClick={onRestart}>
            {t(language, "nav.restart")}
          </button>
        </div>
      </div>

      {lowCoverage && (
        <div className="low-coverage-banner" role="status">
          <span className="low-coverage-icon" aria-hidden="true">
            <AlertIcon />
          </span>
          <div className="low-coverage-copy">
            <p className="low-coverage-title">{t(language, "supportMap.lowCoverageTitle")}</p>
            <p className="low-coverage-body">{t(language, "supportMap.lowCoverageBody")}</p>
            <button className="secondary-action" type="button" onClick={onEditProfile}>
              {t(language, "supportMap.reviewProfileAction")}
            </button>
          </div>
        </div>
      )}

      <div className="support-path" aria-label={t(language, "supportMap.yourProfileLabel")}>
        {visibleGroups.map((group, groupIndex) => (
          <section
            className="path-group"
            data-group={group.id}
            key={group.id}
            aria-labelledby={`${group.id}-title`}
          >
            <div className="path-group-marker" aria-hidden="true">
              <span>{String(groupIndex + 1).padStart(2, "0")}</span>
            </div>
            <div className="path-group-content">
              <div className="path-group-heading">
                <div>
                  <h2 id={`${group.id}-title`}>{group.label}</h2>
                  <p>{group.note}</p>
                </div>
                <span>
                  {t(language, "supportMap.opportunitiesCount", {
                    count: group.opportunities.length
                  })}
                </span>
              </div>

              {group.opportunities.length > 0 ? (
                <div className="opportunity-grid">
                  {group.opportunities.map((opportunity, index) => (
                    <OpportunityCard
                      opportunity={opportunity}
                      key={opportunity.scheme.id}
                      index={index}
                      language={language}
                    />
                  ))}
                </div>
              ) : (
                <div className="empty-path-card">
                  <span className="empty-path-icon" aria-hidden="true">
                    <EmptyPathIcon />
                  </span>
                  <div className="empty-path-copy">
                    <strong>{t(language, "supportMap.emptyGroup")}</strong>
                    <span>{t(language, "supportMap.emptyGroupBody")}</span>
                  </div>
                </div>
              )}
            </div>
          </section>
        ))}
      </div>

      <p className="privacy-note">{t(language, "supportMap.footerNote")}</p>
    </section>
  );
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

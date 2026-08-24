"use client";

import {
  academicPerformanceOptions,
  categoryOptions,
  educationGoalOptions,
  educationStageOptions,
  incomeRangeOptions,
  institutionTypeOptions,
  labelForValue,
  relationshipOptions
} from "@/lib/onboarding/options";
import { languageOptions } from "@/lib/onboarding/languages";
import { selectedStateName } from "@/lib/onboarding/profile";
import { t } from "@/lib/i18n/translations";
import type { OnboardingProfile, InterfaceLanguage } from "@/types/onboarding";

type ProfileSummaryProps = {
  profile: OnboardingProfile;
  language?: InterfaceLanguage;
};

export function ProfileSummary({ profile, language }: ProfileSummaryProps) {
  const languageLabel = languageOptions.find(
    (option) => option.code === profile.interfaceLanguage
  )?.label;

  const rows: [string, string | undefined][] = [
    [t(language, "summaryRow.language"), languageLabel],
    [t(language, "summaryRow.relationship"), labelForValue(relationshipOptions, profile.relationship)],
    [t(language, "summaryRow.stage"), labelForValue(educationStageOptions, profile.educationStage)],
    [t(language, "summaryRow.state"), selectedStateName(profile)],
    [t(language, "summaryRow.institution"), labelForValue(institutionTypeOptions, profile.institutionType)],
    [t(language, "summaryRow.income"), labelForValue(incomeRangeOptions, profile.incomeRange)],
    [
      t(language, "summaryRow.performance"),
      labelForValue(academicPerformanceOptions, profile.academicPerformance)
    ],
    [t(language, "summaryRow.category"), labelForValue(categoryOptions, profile.category)],
    [t(language, "summaryRow.goal"), labelForValue(educationGoalOptions, profile.educationGoal)]
  ];

  return (
    <div className="summary-grid">
      {rows.map(([label, value]) => (
        <div className="summary-item" key={label}>
          <span>{label}</span>
          <strong>{value || t(language, "profile.notSureYet")}</strong>
        </div>
      ))}
      <div className="summary-note">{t(language, "profile.summaryNote")}</div>
    </div>
  );
}

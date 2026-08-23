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
import type { OnboardingProfile } from "@/types/onboarding";
import type { StudentProfile } from "@/types/student";

type ProfileSummaryProps = {
  profile: OnboardingProfile;
  selectedSample: StudentProfile;
};

export function ProfileSummary({ profile, selectedSample }: ProfileSummaryProps) {
  const languageLabel = languageOptions.find(
    (option) => option.code === profile.interfaceLanguage
  )?.label;

  const rows: [string, string | undefined][] = [
    ["Language", languageLabel],
    ["Who this is for", labelForValue(relationshipOptions, profile.relationship)],
    ["Stage", labelForValue(educationStageOptions, profile.educationStage)],
    ["State", selectedStateName(profile)],
    ["Institution", labelForValue(institutionTypeOptions, profile.institutionType)],
    ["Income range", labelForValue(incomeRangeOptions, profile.incomeRange)],
    ["Performance", labelForValue(academicPerformanceOptions, profile.academicPerformance)],
    ["Category", labelForValue(categoryOptions, profile.category)],
    ["Next step", labelForValue(educationGoalOptions, profile.educationGoal)]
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

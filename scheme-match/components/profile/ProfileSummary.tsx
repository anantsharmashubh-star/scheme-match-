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
import {
  RelationshipIcon,
  LocationIcon,
  IncomeIcon,
  GoalIcon
} from "@/components/icons/Icons";
import type { OnboardingProfile, InterfaceLanguage } from "@/types/onboarding";

type ProfileSummaryProps = {
  profile: OnboardingProfile;
  language?: InterfaceLanguage;
};

export function ProfileSummary({ profile, language }: ProfileSummaryProps) {
  const languageLabel = languageOptions.find(
    (option) => option.code === profile.interfaceLanguage
  )?.label;
  const stateLabel = selectedStateName(profile);
  const stageLabel = labelForValue(educationStageOptions, profile.educationStage);
  const notSure = t(language, "profile.notSureYet");

  const snapshotChips = [languageLabel, stateLabel, stageLabel].filter(
    (value): value is string => Boolean(value)
  );

  const groups: {
    icon: React.ReactNode;
    title: string;
    rows: [string, string | undefined][];
  }[] = [
    {
      icon: <RelationshipIcon />,
      title: t(language, "summaryGroup.about"),
      rows: [
        [t(language, "summaryRow.language"), languageLabel],
        [t(language, "summaryRow.relationship"), labelForValue(relationshipOptions, profile.relationship)]
      ]
    },
    {
      icon: <LocationIcon />,
      title: t(language, "summaryGroup.locationEducation"),
      rows: [
        [t(language, "summaryRow.stage"), stageLabel],
        [t(language, "summaryRow.state"), stateLabel],
        [
          t(language, "summaryRow.institution"),
          labelForValue(institutionTypeOptions, profile.institutionType)
        ]
      ]
    },
    {
      icon: <IncomeIcon />,
      title: t(language, "summaryGroup.financial"),
      rows: [
        [t(language, "summaryRow.income"), labelForValue(incomeRangeOptions, profile.incomeRange)],
        [
          t(language, "summaryRow.performance"),
          labelForValue(academicPerformanceOptions, profile.academicPerformance)
        ],
        [t(language, "summaryRow.category"), labelForValue(categoryOptions, profile.category)]
      ]
    },
    {
      icon: <GoalIcon />,
      title: t(language, "summaryGroup.goal"),
      rows: [[t(language, "summaryRow.goal"), labelForValue(educationGoalOptions, profile.educationGoal)]]
    }
  ];

  return (
    <div>
      {snapshotChips.length > 0 && (
        <div className="snapshot-header" aria-label="Profile snapshot">
          {snapshotChips.map((chip) => (
            <span className="snapshot-chip" key={chip}>
              <span className="snapshot-chip-dot" aria-hidden="true" />
              {chip}
            </span>
          ))}
        </div>
      )}

      <div className="summary-grid">
        {groups.map((group) => (
          <div className="summary-group" key={group.title}>
            <p className="summary-group-title">
              {group.icon}
              {group.title}
            </p>
            <div className="summary-group-rows">
              {group.rows.map(([label, value]) => (
                <div className="summary-row" key={label}>
                  <span>{label}</span>
                  <strong>{value || notSure}</strong>
                </div>
              ))}
            </div>
          </div>
        ))}
        <div className="summary-note">{t(language, "profile.summaryNote")}</div>
      </div>
    </div>
  );
}

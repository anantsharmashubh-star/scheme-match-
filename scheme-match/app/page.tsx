"use client";

import { useEffect, useMemo, useState } from "react";
import { AppShell } from "@/components/layout/AppShell";
import { WelcomeStage } from "@/components/journey/WelcomeStage";
import { MatchingStage, TRANSITION_STEP_COUNT } from "@/components/journey/MatchingStage";
import { SupportMapStage } from "@/components/journey/SupportMapStage";
import { ProfileQuestion } from "@/components/profile/ProfileQuestion";
import { StateQuestion } from "@/components/profile/StateQuestion";
import { ProfileSummary } from "@/components/profile/ProfileSummary";
import { StepIcon } from "@/components/icons/Icons";
import {
  buildSyntheticProfile,
  getSyntheticStudents,
  storeDraft
} from "@/lib/support-map/demo-profile";
import { languageOptions } from "@/lib/onboarding/languages";
import { storeLanguage } from "@/lib/onboarding/language-storage";
import {
  academicPerformanceOptions,
  categoryOptions,
  educationGoalOptions,
  educationStageOptions,
  incomeRangeOptions,
  institutionTypeOptions,
  relationshipOptions,
  type LabeledOption
} from "@/lib/onboarding/options";
import {
  applyEducationGoal,
  applyEducationStage,
  applyIncomeRange,
  applyAcademicPerformance,
  applySampleProfile,
  deriveOnboardingProfileFromStudent,
  isFieldRelevant,
  profileProgress,
  toSafeProfileDraft
} from "@/lib/onboarding/profile";
import { schemes } from "@/lib/support-map/matching";
import { t, type TranslationKey } from "@/lib/i18n/translations";
import type {
  AcademicPerformanceId,
  EducationGoalId,
  EducationStage,
  IncomeRangeId,
  InterfaceLanguage,
  OnboardingProfile,
  RelationshipToStudent
} from "@/types/onboarding";
import type { StudentCategory, StudentProfile } from "@/types/student";

type Stage = "welcome" | "profile" | "matching" | "support-map";

type StepId =
  | "language"
  | "relationship"
  | "educationStage"
  | "state"
  | "institutionType"
  | "incomeRange"
  | "academicPerformance"
  | "category"
  | "educationGoal"
  | "summary";

const allStepIds: StepId[] = [
  "language",
  "relationship",
  "educationStage",
  "state",
  "institutionType",
  "incomeRange",
  "academicPerformance",
  "category",
  "educationGoal",
  "summary"
];

// "category" only appears when a currently loaded scheme actually depends on
// it, per the "optional contextual questions appear only when relevant" rule.
const categoryIsRelevant = isFieldRelevant("category", schemes);
const steps = allStepIds.filter((id) => id !== "category" || categoryIsRelevant);

const syntheticStudents = getSyntheticStudents();

export default function Home() {
  const [stage, setStage] = useState<Stage>("welcome");
  const [questionIndex, setQuestionIndex] = useState(0);
  const [profile, setProfile] = useState<OnboardingProfile>(() =>
    deriveOnboardingProfileFromStudent(syntheticStudents[0])
  );
  const [transitionIndex, setTransitionIndex] = useState(0);

  const stepId = steps[questionIndex];
  const progress = profileProgress(profile);
  const language = profile.interfaceLanguage;

  const student = useMemo(() => buildSyntheticProfile(toSafeProfileDraft(profile)), [profile]);

  useEffect(() => {
    if (stage !== "matching") {
      return;
    }

    setTransitionIndex(0);
    const timers = Array.from({ length: TRANSITION_STEP_COUNT }, (_, index) =>
      window.setTimeout(() => {
        setTransitionIndex(index);
      }, index * 850)
    );
    storeDraft(toSafeProfileDraft(profile));
    storeLanguage(profile.interfaceLanguage);
    const doneTimer = window.setTimeout(() => {
      setStage("support-map");
    }, TRANSITION_STEP_COUNT * 850 + 350);

    return () => {
      timers.forEach(window.clearTimeout);
      window.clearTimeout(doneTimer);
    };
  }, [profile, stage]);

  function beginProfile() {
    setStage("profile");
    setQuestionIndex(0);
  }

  function restart() {
    setProfile(deriveOnboardingProfileFromStudent(syntheticStudents[0]));
    setQuestionIndex(0);
    setTransitionIndex(0);
    setStage("welcome");
  }

  function chooseSample(sample: StudentProfile) {
    setProfile((current) => applySampleProfile(current, sample));
    setStage("profile");
    setQuestionIndex(0);
  }

  function editProfile() {
    setStage("profile");
    setQuestionIndex(0);
  }

  function goToNextStep() {
    setQuestionIndex((current) => Math.min(current + 1, steps.length - 1));
  }

  function goBack() {
    if (questionIndex > 0) {
      setQuestionIndex((current) => current - 1);
      return;
    }

    setStage("welcome");
  }

  function answer(id: StepId, value: string) {
    setProfile((current) => applyAnswer(current, id, value));
    goToNextStep();
  }

  function selectState(stateCode: string) {
    setProfile((current) => ({ ...current, stateCode }));
    goToNextStep();
  }

  return (
    <AppShell>
      {stage === "welcome" && (
        <WelcomeStage
          syntheticStudents={syntheticStudents}
          onBegin={beginProfile}
          onChooseSample={chooseSample}
        />
      )}

      {stage === "profile" && (
        <section className="profile-stage" aria-labelledby="profile-title">
          <div className="topbar">
            <button className="text-button" type="button" onClick={goBack}>
              {t(language, "nav.back")}
            </button>
            <button className="text-button" type="button" onClick={restart}>
              {t(language, "nav.restart")}
            </button>
          </div>

          <div className="progress-wrap" aria-label={`${t(language, "profile.sectionLabel")} ${progress}%`}>
            <div className="progress-meta">
              <span>{t(language, "profile.sectionLabel")}</span>
              <span>
                {t(language, "profile.progressOf", {
                  current: questionIndex + 1,
                  total: steps.length
                })}
              </span>
            </div>
            <div className="progress-track">
              <div className="progress-fill" style={{ width: `${progress}%` }} />
            </div>
          </div>

          <div className="question-card">
            {stepId === "state" ? (
              <StateQuestion
                eyebrow={t(language, "step.state.eyebrow")}
                title={t(language, "step.state.title")}
                helper={t(language, "step.state.helper")}
                value={profile.stateCode}
                onSelect={selectState}
              />
            ) : stepId === "summary" ? (
              <>
                <div className="step-header">
                  <span className="step-icon">
                    <StepIcon id="summary" />
                  </span>
                  <p className="eyebrow">{t(language, "step.summary.eyebrow")}</p>
                </div>
                <h2 id="profile-title">{t(language, "step.summary.title")}</h2>
                <p className="helper">{t(language, "step.summary.helper")}</p>
                <ProfileSummary profile={profile} language={language} />
              </>
            ) : (
              <ProfileQuestion
                stepId={stepId}
                eyebrow={t(language, `step.${stepId}.eyebrow` as TranslationKey)}
                title={t(language, `step.${stepId}.title` as TranslationKey)}
                helper={t(language, `step.${stepId}.helper` as TranslationKey)}
                options={optionsFor(stepId)}
                selectedValue={selectedValueFor(profile, stepId)}
                onSelect={(value) => answer(stepId, value)}
              />
            )}

            <div className="question-footer">
              <button className="secondary-action" type="button" onClick={goBack}>
                {t(language, "nav.back")}
              </button>
              {stepId === "summary" ? (
                <button
                  className="primary-action"
                  type="button"
                  onClick={() => setStage("matching")}
                >
                  {t(language, "nav.buildSupportMapAction")}
                </button>
              ) : (
                <button className="secondary-action" type="button" onClick={goToNextStep}>
                  {t(language, "nav.skipForNow")}
                </button>
              )}
            </div>
          </div>

          <p className="privacy-note">{t(language, "profile.privacyNote")}</p>
        </section>
      )}

      {stage === "matching" && (
        <MatchingStage transitionIndex={transitionIndex} language={language} />
      )}

      {stage === "support-map" && (
        <SupportMapStage
          student={student}
          onRestart={restart}
          onEditProfile={editProfile}
          language={language}
        />
      )}
    </AppShell>
  );
}

function optionsFor(stepId: StepId): LabeledOption<string>[] {
  switch (stepId) {
    case "language":
      return languageOptions.map((option) => ({
        value: option.code,
        label: option.label,
        helper: option.helper
      }));
    case "relationship":
      return relationshipOptions;
    case "educationStage":
      return educationStageOptions;
    case "institutionType":
      return institutionTypeOptions;
    case "incomeRange":
      return incomeRangeOptions;
    case "academicPerformance":
      return academicPerformanceOptions;
    case "category":
      return categoryOptions;
    case "educationGoal":
      return educationGoalOptions;
    default:
      return [];
  }
}

function selectedValueFor(profile: OnboardingProfile, stepId: StepId): string | undefined {
  switch (stepId) {
    case "language":
      return profile.interfaceLanguage;
    case "relationship":
      return profile.relationship;
    case "educationStage":
      return profile.educationStage;
    case "institutionType":
      return profile.institutionType;
    case "incomeRange":
      return profile.incomeRange;
    case "academicPerformance":
      return profile.academicPerformance;
    case "category":
      return profile.category;
    case "educationGoal":
      return profile.educationGoal;
    default:
      return undefined;
  }
}

function applyAnswer(
  profile: OnboardingProfile,
  stepId: StepId,
  value: string
): OnboardingProfile {
  switch (stepId) {
    case "language":
      return { ...profile, interfaceLanguage: value as InterfaceLanguage };
    case "relationship":
      return { ...profile, relationship: value as RelationshipToStudent };
    case "educationStage":
      return applyEducationStage(profile, value as EducationStage);
    case "institutionType":
      return { ...profile, institutionType: value as StudentProfile["institutionType"] };
    case "incomeRange":
      return applyIncomeRange(profile, value as IncomeRangeId);
    case "academicPerformance":
      return applyAcademicPerformance(profile, value as AcademicPerformanceId);
    case "category":
      return { ...profile, category: value as StudentCategory };
    case "educationGoal":
      return applyEducationGoal(profile, value as EducationGoalId);
    default:
      return profile;
  }
}

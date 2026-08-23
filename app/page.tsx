"use client";

import { useEffect, useMemo, useState } from "react";
import { AppShell } from "@/components/layout/AppShell";
import { WelcomeStage } from "@/components/journey/WelcomeStage";
import { MatchingStage, transitionSteps } from "@/components/journey/MatchingStage";
import { SupportMapStage } from "@/components/journey/SupportMapStage";
import { ProfileQuestion } from "@/components/profile/ProfileQuestion";
import { StateQuestion } from "@/components/profile/StateQuestion";
import { ProfileSummary } from "@/components/profile/ProfileSummary";
import {
  buildSyntheticProfile,
  getSyntheticStudents,
  storeDraft
} from "@/lib/support-map/demo-profile";
import { languageOptions } from "@/lib/onboarding/languages";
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
  deriveOnboardingProfileFromStudent,
  isFieldRelevant,
  profileProgress,
  selectedStateName,
  toSafeProfileDraft
} from "@/lib/onboarding/profile";
import { schemes } from "@/lib/support-map/matching";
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

type StepDefinition = {
  id: StepId;
  eyebrow: string;
  title: string;
  helper: string;
};

const allSteps: StepDefinition[] = [
  {
    id: "language",
    eyebrow: "Language",
    title: "Which language would you like to use?",
    helper: "SchemeMatch is available in English and Hindi right now. More Indian languages are planned."
  },
  {
    id: "relationship",
    eyebrow: "Who are you helping?",
    title: "Who is this support map for?",
    helper: "This helps us speak to the right person without collecting any extra identity details."
  },
  {
    id: "educationStage",
    eyebrow: "Current stage",
    title: "What stage best describes them right now?",
    helper: "Choose the closest fit. This is for demo matching only."
  },
  {
    id: "state",
    eyebrow: "Location",
    title: "Where is the student currently studying?",
    helper: "This helps narrow state-specific support paths without collecting address or district details."
  },
  {
    id: "institutionType",
    eyebrow: "Institution",
    title: "What type of institution do they attend?",
    helper: "Some opportunities depend on institution type or verification."
  },
  {
    id: "incomeRange",
    eyebrow: "Income range",
    title: "What is the approximate annual family income range?",
    helper: "Choose a range. Do not enter bank, tax, PAN, or payment details."
  },
  {
    id: "academicPerformance",
    eyebrow: "Academic signal",
    title: "How would you describe recent academic performance?",
    helper: "This is used only for deterministic demo rules and readiness notes."
  },
  {
    id: "category",
    eyebrow: "Relevant context",
    title: "Is there a category that may be relevant?",
    helper: "Skip anything that does not apply. No identity document is requested."
  },
  {
    id: "educationGoal",
    eyebrow: "Next step",
    title: "What path are they hoping to move toward?",
    helper: "This helps SchemeMatch prepare the Support Map around the student's direction."
  },
  {
    id: "summary",
    eyebrow: "Ready",
    title: "Build your support map?",
    helper: "We'll use only this safe demo profile information to prepare the matching transition."
  }
];

// "category" only appears when a currently loaded scheme actually depends on
// it, per the "optional contextual questions appear only when relevant" rule.
const categoryIsRelevant = isFieldRelevant("category", schemes);
const steps = allSteps.filter((step) => step.id !== "category" || categoryIsRelevant);

const syntheticStudents = getSyntheticStudents();

export default function Home() {
  const [stage, setStage] = useState<Stage>("welcome");
  const [questionIndex, setQuestionIndex] = useState(0);
  const [profile, setProfile] = useState<OnboardingProfile>(() =>
    deriveOnboardingProfileFromStudent(syntheticStudents[0])
  );
  const [transitionIndex, setTransitionIndex] = useState(0);

  const step = steps[questionIndex];
  const progress = profileProgress(profile);

  const selectedSample = useMemo(() => {
    const stateName = selectedStateName(profile);
    return syntheticStudents.find((student) => student.state === stateName) ?? syntheticStudents[0];
  }, [profile]);

  const student = useMemo(() => buildSyntheticProfile(toSafeProfileDraft(profile)), [profile]);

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
    storeDraft(toSafeProfileDraft(profile));
    const doneTimer = window.setTimeout(() => {
      setStage("support-map");
    }, transitionSteps.length * 850 + 350);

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
    setProfile((current) => ({
      ...deriveOnboardingProfileFromStudent(sample),
      interfaceLanguage: current.interfaceLanguage,
      relationship: current.relationship
    }));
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

  function answer(stepId: StepId, value: string) {
    setProfile((current) => applyAnswer(current, stepId, value));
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
              Back
            </button>
            <button className="text-button" type="button" onClick={restart}>
              Restart
            </button>
          </div>

          <div className="progress-wrap" aria-label={`Profile progress ${progress}%`}>
            <div className="progress-meta">
              <span>Student profile</span>
              <span>
                {questionIndex + 1} of {steps.length}
              </span>
            </div>
            <div className="progress-track">
              <div className="progress-fill" style={{ width: `${progress}%` }} />
            </div>
          </div>

          <div className="question-card">
            {step.id === "state" ? (
              <StateQuestion
                eyebrow={step.eyebrow}
                title={step.title}
                helper={step.helper}
                value={profile.stateCode}
                onSelect={selectState}
              />
            ) : step.id === "summary" ? (
              <>
                <p className="eyebrow">{step.eyebrow}</p>
                <h2 id="profile-title">{step.title}</h2>
                <p className="helper">{step.helper}</p>
                <ProfileSummary profile={profile} selectedSample={selectedSample} />
              </>
            ) : (
              <ProfileQuestion
                eyebrow={step.eyebrow}
                title={step.title}
                helper={step.helper}
                options={optionsFor(step.id)}
                selectedValue={selectedValueFor(profile, step.id)}
                onSelect={(value) => answer(step.id, value)}
              />
            )}

            <div className="question-footer">
              <button className="secondary-action" type="button" onClick={goBack}>
                Back
              </button>
              {step.id === "summary" ? (
                <button
                  className="primary-action"
                  type="button"
                  onClick={() => setStage("matching")}
                >
                  Build my support map →
                </button>
              ) : (
                <button className="secondary-action" type="button" onClick={goToNextStep}>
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

      {stage === "matching" && <MatchingStage transitionIndex={transitionIndex} />}

      {stage === "support-map" && <SupportMapStage student={student} onRestart={restart} />}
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

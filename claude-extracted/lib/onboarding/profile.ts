import { findStateByCode, findStateByName } from "./india-states";
import type {
  AcademicPerformanceId,
  EducationGoalId,
  EducationStage,
  IncomeRangeId,
  OnboardingProfile
} from "@/types/onboarding";
import type { EducationLevel } from "@/types/student";

export const usefulProfileFields: (keyof OnboardingProfile)[] = [
  "interfaceLanguage",
  "relationship",
  "educationStage",
  "stateCode",
  "institutionType",
  "incomeRange",
  "academicPerformance",
  "educationGoal"
];

export function countUsefulDetails(profile: OnboardingProfile) {
  return usefulProfileFields.filter((field) => profile[field] !== undefined).length;
}

export function profileProgress(profile: OnboardingProfile) {
  return Math.round((countUsefulDetails(profile) / usefulProfileFields.length) * 100);
}

export function applyEducationStage(
  profile: OnboardingProfile,
  stage: EducationStage
): OnboardingProfile {
  const mapping: Record<
    EducationStage,
    { educationLevel: EducationLevel; currentClassOrYear?: string }
  > = {
    class_11: { educationLevel: "school", currentClassOrYear: "Class 11" },
    class_12: { educationLevel: "school", currentClassOrYear: "Class 12" },
    college: { educationLevel: "undergraduate", currentClassOrYear: "College" },
    other: { educationLevel: "vocational", currentClassOrYear: "Other" }
  };

  return {
    ...profile,
    educationStage: stage,
    ...mapping[stage]
  };
}

export function applyIncomeRange(
  profile: OnboardingProfile,
  incomeRange: IncomeRangeId
): OnboardingProfile {
  return {
    ...profile,
    incomeRange,
    annualFamilyIncome: incomeValueForRange(incomeRange)
  };
}

export function applyAcademicPerformance(
  profile: OnboardingProfile,
  academicPerformance: AcademicPerformanceId
): OnboardingProfile {
  return {
    ...profile,
    academicPerformance,
    marksPercentage: marksValueForPerformance(academicPerformance)
  };
}

export function applyEducationGoal(
  profile: OnboardingProfile,
  educationGoal: EducationGoalId
): OnboardingProfile {
  return {
    ...profile,
    educationGoal,
    courseField: courseFieldForGoal(educationGoal)
  };
}

export function normalizeStateSelection(profile: OnboardingProfile) {
  if (profile.stateCode) {
    return profile;
  }

  const state = findStateByName(profile.stateCode);
  return state ? { ...profile, stateCode: state.code } : profile;
}

export function selectedStateName(profile: OnboardingProfile) {
  return findStateByCode(profile.stateCode)?.name;
}

export function stageContextCopy(stage?: EducationStage) {
  if (stage === "class_12") {
    return "You're getting ready for your next step after school.";
  }

  return undefined;
}

function incomeValueForRange(incomeRange: IncomeRangeId) {
  const values: Record<IncomeRangeId, number | undefined> = {
    below_180k: 150000,
    between_180k_250k: 220000,
    between_250k_500k: 400000,
    above_500k: 650000,
    not_sure: undefined
  };

  return values[incomeRange];
}

function marksValueForPerformance(academicPerformance: AcademicPerformanceId) {
  const values: Record<AcademicPerformanceId, number | undefined> = {
    above_75: 78,
    between_60_75: 66,
    between_50_60: 55,
    below_50: 45,
    not_available: undefined
  };

  return values[academicPerformance];
}

function courseFieldForGoal(educationGoal: EducationGoalId) {
  const values: Record<EducationGoalId, string | undefined> = {
    engineering: "engineering",
    computer_science: "computer science",
    science: "science",
    commerce: "commerce",
    humanities: "humanities",
    undecided: undefined
  };

  return values[educationGoal];
}

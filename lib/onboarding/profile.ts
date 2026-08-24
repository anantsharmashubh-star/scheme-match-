import { findStateByCode, findStateByName } from "./india-states";
import type {
  AcademicPerformanceId,
  EducationGoalId,
  EducationStage,
  IncomeRangeId,
  OnboardingProfile
} from "@/types/onboarding";
import type { EducationLevel, StudentProfile } from "@/types/student";
import type { Scheme } from "@/types/scheme";
import type { SafeProfileDraft } from "@/lib/support-map/demo-profile";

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

/**
 * Converts a full OnboardingProfile into the smaller SafeProfileDraft shape
 * that the eligibility/support-map layer already consumes. This is the only
 * place that bridges the two layers, so they cannot drift independently.
 */
export function toSafeProfileDraft(profile: OnboardingProfile): SafeProfileDraft {
  return {
    state: selectedStateName(profile),
    educationLevel: profile.educationLevel,
    currentClassOrYear: profile.currentClassOrYear,
    institutionType: profile.institutionType,
    annualFamilyIncome: profile.annualFamilyIncome,
    marksPercentage: profile.marksPercentage,
    category: profile.category,
    courseField: profile.courseField
  };
}

/**
 * Best-effort reverse mapping from a synthetic StudentProfile's raw engine
 * values back to the onboarding-level ids, so sample/demo profiles can
 * preselect the right option in the questionnaire. Not used by the
 * eligibility engine itself.
 */
export function stageForEducationLevel(
  educationLevel?: EducationLevel,
  currentClassOrYear?: string
): EducationStage | undefined {
  if (currentClassOrYear === "Class 11") {
    return "class_11";
  }

  if (currentClassOrYear === "Class 12") {
    return "class_12";
  }

  if (educationLevel === "undergraduate" || educationLevel === "postgraduate") {
    return "college";
  }

  if (educationLevel === "vocational") {
    return "other";
  }

  return undefined;
}

export function incomeRangeForValue(value?: number): IncomeRangeId | undefined {
  if (value === undefined) {
    return "not_sure";
  }

  if (value <= 180000) {
    return "below_180k";
  }

  if (value <= 250000) {
    return "between_180k_250k";
  }

  if (value <= 500000) {
    return "between_250k_500k";
  }

  return "above_500k";
}

export function performanceForMarks(value?: number): AcademicPerformanceId | undefined {
  if (value === undefined) {
    return "not_available";
  }

  if (value >= 75) {
    return "above_75";
  }

  if (value >= 60) {
    return "between_60_75";
  }

  if (value >= 50) {
    return "between_50_60";
  }

  return "below_50";
}

export function goalForCourseField(courseField?: string): EducationGoalId | undefined {
  const match: Record<string, EducationGoalId> = {
    engineering: "engineering",
    "computer science": "computer_science",
    science: "science",
    commerce: "commerce",
    humanities: "humanities"
  };

  if (!courseField) {
    return "undecided";
  }

  return match[courseField] ?? "undecided";
}

/**
 * Seeds an OnboardingProfile from a synthetic StudentProfile so sample
 * profile shortcuts preselect sensible answers throughout the questionnaire.
 * Language and relationship are intentionally left untouched by the caller,
 * since a synthetic student has no opinion on either.
 */
export function deriveOnboardingProfileFromStudent(
  student: StudentProfile
): OnboardingProfile {
  const state = findStateByName(student.state);
  const educationStage = stageForEducationLevel(
    student.educationLevel,
    student.currentClassOrYear
  );

  return {
    stateCode: state?.code,
    educationStage,
    educationLevel: student.educationLevel,
    currentClassOrYear: student.currentClassOrYear,
    institutionType: student.institutionType,
    incomeRange: incomeRangeForValue(student.annualFamilyIncome),
    annualFamilyIncome: student.annualFamilyIncome,
    academicPerformance: performanceForMarks(student.marksPercentage),
    marksPercentage: student.marksPercentage,
    educationGoal: goalForCourseField(student.courseField),
    courseField: student.courseField,
    category: student.category
  };
}

/**
 * Applies a synthetic sample profile on top of the current OnboardingProfile,
 * without overwriting language or relationship, since those are the user's
 * own choices and a synthetic student has no opinion on either. Used by the
 * "try a sample profile" shortcut so it never silently clobbers answers the
 * user has already given for fields the sample doesn't cover.
 */
export function applySampleProfile(
  current: OnboardingProfile,
  sample: StudentProfile
): OnboardingProfile {
  return {
    ...deriveOnboardingProfileFromStudent(sample),
    interfaceLanguage: current.interfaceLanguage,
    relationship: current.relationship
  };
}

/**
 * Whether an optional/contextual profile field is referenced by at least one
 * loaded scheme's eligibility rules. Used to keep questions like "category"
 * out of the flow entirely when nothing currently depends on them, per the
 * "only appear when relevant" onboarding requirement.
 */
export function isFieldRelevant(field: string, schemes: Scheme[]): boolean {
  return schemes.some((scheme) =>
    scheme.eligibilityRules.some((rule) => rule.field === field)
  );
}

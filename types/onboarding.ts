import type { EducationLevel, StudentCategory, StudentProfile } from "./student";

export type InterfaceLanguage = "en" | "hi";

export type RelationshipToStudent = "self" | "child" | "supported_student";

export type EducationStage = "class_11" | "class_12" | "college" | "other";

export type IncomeRangeId =
  | "below_180k"
  | "between_180k_250k"
  | "between_250k_500k"
  | "above_500k"
  | "not_sure";

export type AcademicPerformanceId =
  | "above_75"
  | "between_60_75"
  | "between_50_60"
  | "below_50"
  | "not_available";

export type EducationGoalId =
  | "engineering"
  | "computer_science"
  | "science"
  | "commerce"
  | "humanities"
  | "undecided";

export type OnboardingProfile = {
  interfaceLanguage?: InterfaceLanguage;
  relationship?: RelationshipToStudent;
  stateCode?: string;
  educationStage?: EducationStage;
  educationLevel?: EducationLevel;
  currentClassOrYear?: string;
  institutionType?: StudentProfile["institutionType"];
  incomeRange?: IncomeRangeId;
  annualFamilyIncome?: number;
  academicPerformance?: AcademicPerformanceId;
  marksPercentage?: number;
  educationGoal?: EducationGoalId;
  courseField?: string;
  category?: StudentCategory;
};

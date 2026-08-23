import type {
  AcademicPerformanceId,
  EducationGoalId,
  EducationStage,
  IncomeRangeId,
  RelationshipToStudent
} from "@/types/onboarding";
import type { StudentCategory, StudentProfile } from "@/types/student";

export type LabeledOption<TValue extends string> = {
  value: TValue;
  label: string;
  helper?: string;
};

export const relationshipOptions: LabeledOption<RelationshipToStudent>[] = [
  { value: "self", label: "Myself", helper: "You are the student." },
  { value: "child", label: "My child", helper: "You are supporting your child." },
  {
    value: "supported_student",
    label: "A student I support",
    helper: "You are guiding a student who isn't your child."
  }
];

export const educationStageOptions: LabeledOption<EducationStage>[] = [
  { value: "class_11", label: "Class 11" },
  { value: "class_12", label: "Class 12" },
  { value: "college", label: "College" },
  { value: "other", label: "Other" }
];

export const institutionTypeOptions: LabeledOption<
  NonNullable<StudentProfile["institutionType"]>
>[] = [
  { value: "government", label: "Government" },
  { value: "aided", label: "Aided" },
  { value: "private", label: "Private" },
  { value: "open", label: "Open schooling" }
];

export const incomeRangeOptions: LabeledOption<IncomeRangeId>[] = [
  { value: "below_180k", label: "Below Rs 1.8L" },
  { value: "between_180k_250k", label: "Rs 1.8L to Rs 2.5L" },
  { value: "between_250k_500k", label: "Rs 2.5L to Rs 5L" },
  { value: "above_500k", label: "Above Rs 5L" },
  { value: "not_sure", label: "Not sure", helper: "We'll mark this as needing verification" }
];

export const academicPerformanceOptions: LabeledOption<AcademicPerformanceId>[] = [
  { value: "above_75", label: "Above 75%" },
  { value: "between_60_75", label: "60% to 75%" },
  { value: "between_50_60", label: "50% to 60%" },
  { value: "below_50", label: "Below 50%" },
  { value: "not_available", label: "Not available" }
];

export const educationGoalOptions: LabeledOption<EducationGoalId>[] = [
  { value: "engineering", label: "Engineering or technology" },
  { value: "computer_science", label: "Computer science" },
  { value: "science", label: "Science or mathematics" },
  { value: "commerce", label: "Commerce" },
  { value: "humanities", label: "Arts or humanities" },
  { value: "undecided", label: "Still deciding" }
];

export const categoryOptions: LabeledOption<StudentCategory>[] = [
  { value: "general", label: "General" },
  { value: "sc", label: "SC" },
  { value: "st", label: "ST" },
  { value: "obc", label: "OBC" },
  { value: "ews", label: "EWS" },
  { value: "minority", label: "Minority" },
  { value: "other", label: "Prefer not to say" }
];

export function labelForValue<TValue extends string>(
  options: LabeledOption<TValue>[],
  value?: TValue
): string | undefined {
  return options.find((option) => option.value === value)?.label;
}

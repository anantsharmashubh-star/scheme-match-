import type { RequirementDocument } from "./application";

export type EducationLevel =
  | "school"
  | "undergraduate"
  | "postgraduate"
  | "vocational";

export type StudentCategory =
  | "general"
  | "sc"
  | "st"
  | "obc"
  | "ews"
  | "minority"
  | "other";

export type StudentProfile = {
  id: string;
  synthetic: true;
  name: string;
  age: number;
  state: string;
  district?: string;
  educationLevel: EducationLevel;
  currentClassOrYear?: string;
  institutionType?: "government" | "private" | "aided" | "open";
  annualFamilyIncome?: number;
  category?: StudentCategory;
  gender?: "female" | "male" | "other" | "prefer_not_to_say";
  disability?: boolean;
  marksPercentage?: number;
  courseField?: string;
  documents: RequirementDocument[];
};

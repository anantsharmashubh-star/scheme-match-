import mockStudents from "@/data/mock-students.json";
import type { StudentProfile } from "@/types/student";

export type SafeProfileDraft = Partial<
  Pick<
    StudentProfile,
    | "state"
    | "educationLevel"
    | "currentClassOrYear"
    | "institutionType"
    | "annualFamilyIncome"
    | "marksPercentage"
    | "category"
    | "courseField"
  >
>;

const syntheticStudents = mockStudents as StudentProfile[];

export function getSyntheticStudents() {
  return syntheticStudents;
}

export function seedDraftFromStudent(student: StudentProfile): SafeProfileDraft {
  return {
    state: student.state,
    educationLevel: student.educationLevel,
    currentClassOrYear: student.currentClassOrYear,
    institutionType: student.institutionType,
    annualFamilyIncome: student.annualFamilyIncome,
    marksPercentage: student.marksPercentage,
    category: student.category,
    courseField: student.courseField
  };
}

export function findNearestSyntheticStudent(draft: SafeProfileDraft): StudentProfile {
  return (
    syntheticStudents.find((student) => student.state === draft.state) ??
    syntheticStudents[0]
  );
}

export function buildSyntheticProfile(draft: SafeProfileDraft): StudentProfile {
  const baseStudent = findNearestSyntheticStudent(draft);

  return {
    ...baseStudent,
    ...removeUndefined(draft),
    id: "student-demo-current",
    synthetic: true,
    name: "Current Demo Student"
  };
}

export function readStoredDraft(): SafeProfileDraft | undefined {
  if (typeof window === "undefined") {
    return undefined;
  }

  const stored = window.sessionStorage.getItem("schemematch.safeProfileDraft");

  if (!stored) {
    return undefined;
  }

  try {
    return JSON.parse(stored) as SafeProfileDraft;
  } catch {
    return undefined;
  }
}

export function storeDraft(draft: SafeProfileDraft) {
  if (typeof window === "undefined") {
    return;
  }

  window.sessionStorage.setItem(
    "schemematch.safeProfileDraft",
    JSON.stringify(draft)
  );
}

function removeUndefined(draft: SafeProfileDraft): SafeProfileDraft {
  return Object.fromEntries(
    Object.entries(draft).filter(([, value]) => value !== undefined)
  ) as SafeProfileDraft;
}

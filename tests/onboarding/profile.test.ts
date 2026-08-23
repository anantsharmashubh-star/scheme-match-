import { describe, expect, it } from "vitest";
import {
  applyAcademicPerformance,
  applyEducationGoal,
  applyEducationStage,
  applyIncomeRange,
  deriveOnboardingProfileFromStudent,
  incomeRangeForValue,
  isFieldRelevant,
  performanceForMarks,
  profileProgress,
  selectedStateName,
  stageForEducationLevel,
  toSafeProfileDraft
} from "@/lib/onboarding/profile";
import { findScheme, findStudent } from "../fixtures/demo-data";
import type { OnboardingProfile } from "@/types/onboarding";

describe("lib/onboarding/profile", () => {
  it("applyEducationStage maps a UI stage id to engine-level fields", () => {
    const profile = applyEducationStage({}, "class_12");

    expect(profile.educationLevel).toBe("school");
    expect(profile.currentClassOrYear).toBe("Class 12");
    expect(profile.educationStage).toBe("class_12");
  });

  it("applyIncomeRange and applyAcademicPerformance set both the id and the raw engine value", () => {
    const withIncome = applyIncomeRange({}, "below_180k");
    expect(withIncome.annualFamilyIncome).toBe(150000);

    const withMarks = applyAcademicPerformance({}, "above_75");
    expect(withMarks.marksPercentage).toBe(78);
  });

  it("applyEducationGoal derives a courseField the eligibility engine understands", () => {
    const profile = applyEducationGoal({}, "computer_science");
    expect(profile.courseField).toBe("computer science");
  });

  it("selectedStateName resolves a stored stateCode back to a display name", () => {
    const profile: OnboardingProfile = { stateCode: "RJ" };
    expect(selectedStateName(profile)).toBe("Rajasthan");
  });

  it("toSafeProfileDraft bridges an OnboardingProfile into the shape the engine consumes", () => {
    const profile: OnboardingProfile = {
      stateCode: "MH",
      educationLevel: "undergraduate",
      annualFamilyIncome: 200000,
      marksPercentage: 70,
      courseField: "engineering"
    };

    const draft = toSafeProfileDraft(profile);

    expect(draft.state).toBe("Maharashtra");
    expect(draft.educationLevel).toBe("undergraduate");
    expect(draft.annualFamilyIncome).toBe(200000);
  });

  it("incomeRangeForValue and performanceForMarks bucket values consistently with applyIncomeRange", () => {
    expect(incomeRangeForValue(150000)).toBe("below_180k");
    expect(incomeRangeForValue(undefined)).toBe("not_sure");
    expect(performanceForMarks(78)).toBe("above_75");
    expect(performanceForMarks(undefined)).toBe("not_available");
  });

  it("stageForEducationLevel best-effort reverses applyEducationStage", () => {
    expect(stageForEducationLevel("school", "Class 11")).toBe("class_11");
    expect(stageForEducationLevel("undergraduate")).toBe("college");
    expect(stageForEducationLevel("vocational")).toBe("other");
  });

  it("deriveOnboardingProfileFromStudent round-trips a synthetic student into onboarding ids", () => {
    const student = findStudent("student-demo-aanya");
    const profile = deriveOnboardingProfileFromStudent(student);

    expect(profile.stateCode).toBe("MH");
    expect(selectedStateName(profile)).toBe(student.state);
    expect(profile.incomeRange).toBe(incomeRangeForValue(student.annualFamilyIncome));
  });

  it("profileProgress increases as useful fields are filled in", () => {
    const empty = profileProgress({});
    const partial = profileProgress({
      interfaceLanguage: "en",
      relationship: "self",
      stateCode: "MH"
    });

    expect(partial).toBeGreaterThan(empty);
  });

  it("isFieldRelevant reflects whether any loaded scheme's rules reference the field", () => {
    const schemes = [findScheme("demo-girls-stem-support")];

    expect(isFieldRelevant("courseField", schemes)).toBe(true);
    expect(isFieldRelevant("category", schemes)).toBe(false);
  });
});

import { describe, expect, it } from "vitest";
import { evaluateRule } from "@/lib/eligibility/evaluators";
import type { EligibilityRule } from "@/types/eligibility";
import type { StudentProfile } from "@/types/student";

const baseStudent: StudentProfile = {
  id: "student-test",
  synthetic: true,
  name: "Test Student",
  age: 18,
  state: "Karnataka",
  educationLevel: "undergraduate",
  annualFamilyIncome: 200000,
  gender: "female",
  disability: false,
  marksPercentage: 62,
  courseField: "engineering",
  documents: []
};

function rule(partial: Partial<EligibilityRule>): EligibilityRule {
  return {
    id: "test-rule",
    field: "state",
    operator: "equals",
    value: "Karnataka",
    required: true,
    reason: "Test reason",
    ...partial
  };
}

describe("evaluateRule", () => {
  it("passes equality rules", () => {
    expect(evaluateRule(baseStudent, rule({ field: "state" })).passed).toBe(true);
  });

  it("supports numeric less-than-or-equal rules", () => {
    const result = evaluateRule(
      baseStudent,
      rule({ field: "annualFamilyIncome", operator: "lte", value: 250000 })
    );

    expect(result.passed).toBe(true);
  });

  it("supports list membership rules", () => {
    const result = evaluateRule(
      baseStudent,
      rule({
        field: "courseField",
        operator: "in",
        value: ["engineering", "science"]
      })
    );

    expect(result.passed).toBe(true);
  });

  it("marks missing profile fields as uncertain", () => {
    const result = evaluateRule(
      { ...baseStudent, annualFamilyIncome: undefined },
      rule({ field: "annualFamilyIncome", operator: "lte", value: 250000 })
    );

    expect(result.known).toBe(false);
    expect(result.passed).toBe(false);
  });
});

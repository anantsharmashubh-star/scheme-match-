import { describe, expect, it } from "vitest";
import { eligibilityEngine } from "@/lib/eligibility/engine";
import { findScheme, findStudent } from "../fixtures/demo-data";
import type { StudentProfile } from "@/types/student";

describe("DeterministicEligibilityEngine", () => {
  it("returns strong_match without numerical eligibility percentages", () => {
    const result = eligibilityEngine.evaluate({
      student: findStudent("student-demo-aanya"),
      scheme: findScheme("demo-state-merit-aid")
    });

    expect(result.status).toBe("strong_match");
    expect(result.applicationReadiness).toBe("ready_to_prepare");
    expect(result.determinedBy).toBe("rules_engine");
    expect(result).not.toHaveProperty("score");
    expect(result).not.toHaveProperty("percentage");
  });

  it("returns needs_verification when required rules pass but required documents are missing", () => {
    const result = eligibilityEngine.evaluate({
      student: findStudent("student-demo-kavya"),
      scheme: findScheme("demo-school-continuation-grant")
    });

    expect(result.status).toBe("strong_match");
    expect(result.applicationReadiness).toBe("missing_required_items");
    expect(result.missingRequirements.map((item) => item.id)).toContain(
      "residence-proof"
    );
    expect(result.nextSteps.some((step) => step.id === "collect-residence-proof")).toBe(
      true
    );
  });

  it("returns not_currently_a_match when a required rule fails", () => {
    const result = eligibilityEngine.evaluate({
      student: findStudent("student-demo-imran"),
      scheme: findScheme("demo-girls-stem-support")
    });

    expect(result.status).toBe("not_currently_a_match");
    expect(result.applicationReadiness).toBe("not_ready");
    expect(result.failedRules.some((rule) => rule.ruleId === "female-student")).toBe(
      true
    );
  });

  it("returns insufficient_information when all required rules are unknown", () => {
    const student = {
      ...findStudent("student-demo-aanya"),
      state: undefined,
      annualFamilyIncome: undefined,
      marksPercentage: undefined
    } as unknown as StudentProfile;
    const scheme = {
      ...findScheme("demo-state-merit-aid"),
      eligibilityRules: findScheme("demo-state-merit-aid").eligibilityRules.filter(
        (rule) => rule.field !== "educationLevel"
      )
    };

    const result = eligibilityEngine.evaluate({ student, scheme });

    expect(result.status).toBe("insufficient_information");
    expect(result.uncertainRules).toHaveLength(3);
  });

  it("includes relevant deadline information from curated demo data", () => {
    const result = eligibilityEngine.evaluate({
      student: findStudent("student-demo-aanya"),
      scheme: findScheme("demo-state-merit-aid")
    });

    expect(result.deadlineLabel).toBe("Demo deadline: 30 September 2026");
  });
});

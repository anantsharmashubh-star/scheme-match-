import type { EligibilityRule, RuleEvaluation } from "@/types/eligibility";
import type { StudentProfile } from "@/types/student";

function readField(profile: StudentProfile, field: string): unknown {
  return profile[field as keyof StudentProfile];
}

function isKnown(value: unknown): boolean {
  return value !== undefined && value !== null && value !== "";
}

function asNumber(value: unknown): number | undefined {
  return typeof value === "number" && Number.isFinite(value) ? value : undefined;
}

export function evaluateRule(
  profile: StudentProfile,
  rule: EligibilityRule
): RuleEvaluation {
  const actualValue = readField(profile, rule.field);

  if (!isKnown(actualValue)) {
    return {
      ruleId: rule.id,
      field: rule.field,
      passed: false,
      known: false,
      required: rule.required,
      reason: rule.reason,
      actualValue,
      expectedValue: rule.value
    };
  }

  let passed = false;

  switch (rule.operator) {
    case "equals":
      passed = actualValue === rule.value;
      break;
    case "not_equals":
      passed = actualValue !== rule.value;
      break;
    case "in":
      passed = Array.isArray(rule.value) && rule.value.includes(actualValue);
      break;
    case "not_in":
      passed = Array.isArray(rule.value) && !rule.value.includes(actualValue);
      break;
    case "gte": {
      const actualNumber = asNumber(actualValue);
      const expectedNumber = asNumber(rule.value);
      passed =
        actualNumber !== undefined &&
        expectedNumber !== undefined &&
        actualNumber >= expectedNumber;
      break;
    }
    case "lte": {
      const actualNumber = asNumber(actualValue);
      const expectedNumber = asNumber(rule.value);
      passed =
        actualNumber !== undefined &&
        expectedNumber !== undefined &&
        actualNumber <= expectedNumber;
      break;
    }
    case "between": {
      const actualNumber = asNumber(actualValue);
      const range = Array.isArray(rule.value) ? rule.value : [];
      const min = asNumber(range[0]);
      const max = asNumber(range[1]);
      passed =
        actualNumber !== undefined &&
        min !== undefined &&
        max !== undefined &&
        actualNumber >= min &&
        actualNumber <= max;
      break;
    }
    case "exists":
      passed = isKnown(actualValue);
      break;
  }

  return {
    ruleId: rule.id,
    field: rule.field,
    passed,
    known: true,
    required: rule.required,
    reason: rule.reason,
    actualValue,
    expectedValue: rule.value
  };
}

import { evaluateRule } from "./evaluators";
import { buildNextSteps } from "./explanations";
import type {
  ApplicationReadiness,
  MatchResult,
  MatchStatus,
  RuleEvaluation
} from "@/types/eligibility";
import type { Scheme } from "@/types/scheme";
import type { StudentProfile } from "@/types/student";

export type EligibilityEngineInput = {
  student: StudentProfile;
  scheme: Scheme;
};

export interface EligibilityEngine {
  evaluate(input: EligibilityEngineInput): MatchResult;
}

export class DeterministicEligibilityEngine implements EligibilityEngine {
  evaluate({ student, scheme }: EligibilityEngineInput): MatchResult {
    const evaluations = scheme.eligibilityRules.map((rule) =>
      evaluateRule(student, rule)
    );

    const passedRules = evaluations.filter((rule) => rule.known && rule.passed);
    const failedRules = evaluations.filter((rule) => rule.known && !rule.passed);
    const uncertainRules = evaluations.filter((rule) => !rule.known);
    const missingRequirements = findMissingRequirements(student, scheme);
    const status = determineStatus(evaluations);
    const applicationReadiness = determineReadiness(
      status,
      missingRequirements.length,
      uncertainRules.some((rule) => rule.required)
    );

    const resultWithoutSteps = {
      schemeId: scheme.id,
      studentId: student.id,
      status,
      applicationReadiness,
      passedRules,
      failedRules,
      uncertainRules,
      missingRequirements,
      deadlineLabel: scheme.deadline.label,
      determinedBy: "rules_engine" as const
    };

    return {
      ...resultWithoutSteps,
      nextSteps: buildNextSteps(resultWithoutSteps)
    };
  }
}

export const eligibilityEngine = new DeterministicEligibilityEngine();

function determineStatus(evaluations: RuleEvaluation[]): MatchStatus {
  const requiredRules = evaluations.filter((rule) => rule.required);
  const requiredFailures = requiredRules.filter((rule) => rule.known && !rule.passed);
  const requiredUnknowns = requiredRules.filter((rule) => !rule.known);
  const optionalFailures = evaluations.filter(
    (rule) => !rule.required && rule.known && !rule.passed
  );

  if (requiredFailures.length > 0) {
    return "not_currently_a_match";
  }

  if (requiredUnknowns.length === requiredRules.length && requiredRules.length > 0) {
    return "insufficient_information";
  }

  if (requiredUnknowns.length > 0 || optionalFailures.length > 0) {
    return "needs_verification";
  }

  return "strong_match";
}

function determineReadiness(
  status: MatchStatus,
  missingRequirementCount: number,
  hasRequiredUnknowns: boolean
): ApplicationReadiness {
  if (status === "not_currently_a_match" || status === "insufficient_information") {
    return "not_ready";
  }

  if (hasRequiredUnknowns || status === "needs_verification") {
    return "needs_verification";
  }

  if (missingRequirementCount > 0) {
    return "missing_required_items";
  }

  return "ready_to_prepare";
}

function findMissingRequirements(student: StudentProfile, scheme: Scheme) {
  return scheme.requirements.filter((requirement) => {
    if (!requirement.mandatory) {
      return false;
    }

    const document = student.documents.find(
      (item) => item.requirementId === requirement.id
    );

    return !document || document.status !== "available";
  });
}

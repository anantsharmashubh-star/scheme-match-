import type { ActionStep, MatchResult } from "@/types/eligibility";
import type { Requirement } from "@/types/scheme";

export function buildNextSteps(result: Omit<MatchResult, "nextSteps">): ActionStep[] {
  const steps: ActionStep[] = [];

  for (const rule of result.uncertainRules.filter((item) => item.required)) {
    steps.push({
      id: `verify-${rule.ruleId}`,
      title: `Verify ${rule.field}`,
      detail: rule.reason,
      priority: "high"
    });
  }

  for (const requirement of result.missingRequirements) {
    steps.push({
      id: `collect-${requirement.id}`,
      title: `Prepare ${requirement.label}`,
      detail: describeRequirement(requirement),
      priority: requirement.mandatory ? "high" : "medium"
    });
  }

  if (steps.length === 0 && result.status === "strong_match") {
    steps.push({
      id: "review-mock-application",
      title: "Review the mock application",
      detail: "The deterministic rules engine found no required blockers in the demo data.",
      priority: "medium"
    });
  }

  if (steps.length === 0 && result.status === "not_currently_a_match") {
    steps.push({
      id: "review-failed-rules",
      title: "Review why this is not currently a match",
      detail: "The required rule results explain which criteria are not met in the demo data.",
      priority: "medium"
    });
  }

  return steps;
}

function describeRequirement(requirement: Requirement): string {
  const proofText = requirement.acceptableProofs?.length
    ? ` Demo acceptable proofs: ${requirement.acceptableProofs.join(", ")}.`
    : "";

  return `${requirement.mandatory ? "Required" : "Optional"} demo item.${proofText}`;
}

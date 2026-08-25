import schemesData from "@/data/schemes.json";
import { eligibilityEngine } from "@/lib/eligibility/engine";
import type { MatchResult, MatchStatus } from "@/types/eligibility";
import type { Scheme } from "@/types/scheme";
import type { StudentProfile } from "@/types/student";

export type SupportMapGroupId =
  | "strong_match"
  | "needs_verification"
  | "prepare_for_later"
  | "not_currently_a_match";

export type SupportMapOpportunity = {
  scheme: Scheme;
  result: MatchResult;
  groupId: SupportMapGroupId;
  statusLabel: string;
  reasons: string[];
  attentionItems: string[];
  nextAction: string;
};

export const schemes = schemesData as Scheme[];

export function buildSupportMap(student: StudentProfile): SupportMapOpportunity[] {
  return schemes
    .map((scheme) => {
      const result = eligibilityEngine.evaluate({ student, scheme });

      return {
        scheme,
        result,
        groupId: groupForResult(result),
        statusLabel: statusLabelFor(result.status),
        reasons: reasonsFor(result),
        attentionItems: attentionItemsFor(result),
        nextAction: nextActionFor(result)
      };
    })
    .sort(sortOpportunities);
}

export function findScheme(id: string): Scheme | undefined {
  return schemes.find((scheme) => scheme.id === id);
}

/**
 * True when nothing in the current (limited, demo) scheme dataset is a
 * strong match, needs verification, or worth preparing for later — i.e.
 * every scheme evaluated to "not_currently_a_match" or there was nothing to
 * evaluate at all. Used to show an honest low-coverage state instead of a
 * support map that looks broken/empty.
 */
export function hasLimitedCoverage(opportunities: SupportMapOpportunity[]): boolean {
  return opportunities.every((opportunity) => opportunity.groupId === "not_currently_a_match");
}

export function statusLabelFor(status: MatchStatus) {
  const labels: Record<MatchStatus, string> = {
    strong_match: "Likely match",
    needs_verification: "Needs verification",
    not_currently_a_match: "Not currently a match",
    insufficient_information: "Insufficient information"
  };

  return labels[status];
}

function groupForResult(result: MatchResult): SupportMapGroupId {
  if (result.status === "strong_match") {
    return "strong_match";
  }

  if (result.status === "needs_verification") {
    return "needs_verification";
  }

  if (result.status === "insufficient_information") {
    return "prepare_for_later";
  }

  return "not_currently_a_match";
}

function reasonsFor(result: MatchResult): string[] {
  if (result.passedRules.length === 0) {
    return ["We need more verified information before this can be assessed."];
  }

  return result.passedRules.slice(0, 3).map((rule) => rule.reason);
}

function attentionItemsFor(result: MatchResult): string[] {
  const failed = result.failedRules
    .filter((rule) => rule.required)
    .slice(0, 2)
    .map((rule) => rule.reason);
  const uncertain = result.uncertainRules
    .filter((rule) => rule.required)
    .slice(0, 2)
    .map((rule) => rule.reason);
  const missing = result.missingRequirements
    .slice(0, 3)
    .map((requirement) => `Missing: ${requirement.label}`);

  return [...failed, ...uncertain, ...missing].slice(0, 4);
}

function nextActionFor(result: MatchResult): string {
  if (result.nextSteps[0]) {
    return result.nextSteps[0].title;
  }

  if (result.status === "strong_match") {
    return "Review requirements and prepare a mock application";
  }

  if (result.status === "not_currently_a_match") {
    return "Review why this is not currently a fit";
  }

  return "Verify missing information";
}

function sortOpportunities(
  left: SupportMapOpportunity,
  right: SupportMapOpportunity
) {
  const order: Record<SupportMapGroupId, number> = {
    strong_match: 0,
    needs_verification: 1,
    prepare_for_later: 2,
    not_currently_a_match: 3
  };

  return order[left.groupId] - order[right.groupId];
}

import type { Requirement } from "./scheme";
import type { StudentProfile } from "./student";

export type MatchStatus =
  | "strong_match"
  | "needs_verification"
  | "not_currently_a_match"
  | "insufficient_information";

export type ApplicationReadiness =
  | "ready_to_prepare"
  | "missing_required_items"
  | "needs_verification"
  | "not_ready";

export type EligibilityOperator =
  | "equals"
  | "not_equals"
  | "in"
  | "not_in"
  | "gte"
  | "lte"
  | "between"
  | "exists";

export type EligibilityRule = {
  id: string;
  field: keyof StudentProfile | string;
  operator: EligibilityOperator;
  value?: unknown;
  required: boolean;
  reason: string;
};

export type RuleEvaluation = {
  ruleId: string;
  field: string;
  passed: boolean;
  known: boolean;
  required: boolean;
  reason: string;
  actualValue?: unknown;
  expectedValue?: unknown;
};

export type ActionStep = {
  id: string;
  title: string;
  detail: string;
  priority: "high" | "medium" | "low";
};

export type MatchResult = {
  schemeId: string;
  studentId: string;
  status: MatchStatus;
  applicationReadiness: ApplicationReadiness;
  passedRules: RuleEvaluation[];
  failedRules: RuleEvaluation[];
  uncertainRules: RuleEvaluation[];
  missingRequirements: Requirement[];
  nextSteps: ActionStep[];
  deadlineLabel: string;
  determinedBy: "rules_engine";
};

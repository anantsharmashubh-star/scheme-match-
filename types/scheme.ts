import type { EligibilityRule } from "./eligibility";

export type Requirement = {
  id: string;
  label: string;
  type:
    | "document"
    | "academic"
    | "income"
    | "residence"
    | "identity"
    | "institution"
    | "other";
  mandatory: boolean;
  acceptableProofs?: string[];
  mockOnly: true;
};

export type DeadlineInfo = {
  label: string;
  date?: string;
  certainty: "confirmed_demo" | "approximate_demo" | "not_available";
  note: string;
};

export type BenefitValue =
  | {
      kind: "fixed_amount";
      amountInRupees: number;
      period?: "one_time" | "monthly" | "annual";
      reliability: "curated_demo";
    }
  | {
      kind: "variable_or_unknown";
      description: string;
    };

export type Scheme = {
  id: string;
  demo: true;
  title: string;
  providerName: string;
  providerType: "central" | "state" | "private" | "ngo" | "institutional";
  prototypeDisclaimer: string;
  stateScope?: string[];
  educationLevels: string[];
  benefitType:
    | "scholarship"
    | "fee_support"
    | "hostel"
    | "exam_fee"
    | "mentorship"
    | "other";
  benefitSummary: string;
  benefitValue: BenefitValue;
  description: string;
  eligibilityRules: EligibilityRule[];
  requirements: Requirement[];
  applicationMode: "mock_only";
  deadline: DeadlineInfo;
  sourceNote?: string;
  lastReviewed?: string;
};

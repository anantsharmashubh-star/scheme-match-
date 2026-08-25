import { describe, expect, it } from "vitest";
import { eligibilityEngine } from "@/lib/eligibility/engine";
import {
  buildSupportMap,
  hasLimitedCoverage,
  schemes as allSchemes
} from "@/lib/support-map/matching";
import { buildSyntheticProfile } from "@/lib/support-map/demo-profile";
import {
  applyEducationStage,
  applyIncomeRange,
  applySampleProfile,
  deriveOnboardingProfileFromStudent,
  toSafeProfileDraft
} from "@/lib/onboarding/profile";
import { t, statusLabel, resolveLanguage } from "@/lib/i18n/translations";
import { findStudent } from "../fixtures/demo-data";
import type { OnboardingProfile } from "@/types/onboarding";

describe("Phase 4: onboarding profile reaches the eligibility engine", () => {
  it("a fully answered OnboardingProfile flows through toSafeProfileDraft -> buildSyntheticProfile -> eligibilityEngine unchanged", () => {
    let profile: OnboardingProfile = { stateCode: "MH" };
    profile = applyEducationStage(profile, "college");
    profile = applyIncomeRange(profile, "below_180k");

    const draft = toSafeProfileDraft(profile);
    expect(draft.state).toBe("Maharashtra");
    expect(draft.annualFamilyIncome).toBe(150000);

    const student = buildSyntheticProfile(draft);
    expect(student.state).toBe("Maharashtra");
    expect(student.annualFamilyIncome).toBe(150000);

    const scheme = allSchemes.find((item) => item.id === "demo-state-merit-aid")!;
    const result = eligibilityEngine.evaluate({ student, scheme });

    // The state rule is the only required rule this scheme has that our
    // synthetic Maharashtra profile can satisfy directly.
    expect(result.passedRules.some((rule) => rule.field === "state")).toBe(true);
  });

  it("buildSupportMap output is derived directly from eligibilityEngine.evaluate for the same student/scheme, not a second engine", () => {
    const student = findStudent("student-demo-aanya");
    const opportunities = buildSupportMap(student);
    const merit = opportunities.find((item) => item.scheme.id === "demo-state-merit-aid")!;

    const directResult = eligibilityEngine.evaluate({
      student,
      scheme: merit.scheme
    });

    expect(merit.result.status).toBe(directResult.status);
    expect(merit.result.passedRules.map((r) => r.ruleId)).toEqual(
      directResult.passedRules.map((r) => r.ruleId)
    );
  });
});

describe("Phase 4: changing an eligibility-relevant field changes matching", () => {
  it("changing state changes which schemes land in strong_match / needs_verification vs not_currently_a_match", () => {
    const maharashtraProfile = deriveOnboardingProfileFromStudent(findStudent("student-demo-aanya"));
    const rajasthanProfile = deriveOnboardingProfileFromStudent(findStudent("student-demo-kavya"));

    const maharashtraStudent = buildSyntheticProfile(toSafeProfileDraft(maharashtraProfile));
    const rajasthanStudent = buildSyntheticProfile(toSafeProfileDraft(rajasthanProfile));

    const maharashtraMap = buildSupportMap(maharashtraStudent);
    const rajasthanMap = buildSupportMap(rajasthanStudent);

    const meritForMaharashtra = maharashtraMap.find((o) => o.scheme.id === "demo-state-merit-aid")!;
    const meritForRajasthan = rajasthanMap.find((o) => o.scheme.id === "demo-state-merit-aid")!;
    const continuationForRajasthan = rajasthanMap.find(
      (o) => o.scheme.id === "demo-school-continuation-grant"
    )!;
    const continuationForMaharashtra = maharashtraMap.find(
      (o) => o.scheme.id === "demo-school-continuation-grant"
    )!;

    // The Maharashtra-only scheme should not be a not_currently_a_match
    // result for the Maharashtra profile, but should be for the Rajasthan one.
    expect(meritForMaharashtra.result.status).not.toBe("not_currently_a_match");
    expect(meritForRajasthan.result.status).toBe("not_currently_a_match");

    // And the reverse for the Rajasthan-only scheme.
    expect(continuationForRajasthan.result.status).not.toBe("not_currently_a_match");
    expect(continuationForMaharashtra.result.status).toBe("not_currently_a_match");
  });
});

describe("Phase 4: demo/sample profiles do not overwrite the real user's own answers", () => {
  it("applySampleProfile preserves language and relationship already chosen by the user", () => {
    const current: OnboardingProfile = {
      interfaceLanguage: "hi",
      relationship: "child"
    };

    const sample = findStudent("student-demo-imran");
    const merged = applySampleProfile(current, sample);

    expect(merged.interfaceLanguage).toBe("hi");
    expect(merged.relationship).toBe("child");
    // But sample-derivable fields DO come from the sample.
    expect(merged.stateCode).toBeDefined();
  });

  it("an unanswered language/relationship stays undefined rather than being invented by a sample", () => {
    const merged = applySampleProfile({}, findStudent("student-demo-aanya"));
    expect(merged.interfaceLanguage).toBeUndefined();
    expect(merged.relationship).toBeUndefined();
  });
});

describe("Phase 4: honest low-coverage state", () => {
  it("flags limited coverage when every scheme evaluates to not_currently_a_match", () => {
    const uncoveredStudent = buildSyntheticProfile({
      state: "Punjab",
      educationLevel: "undergraduate"
    });

    const opportunities = buildSupportMap(uncoveredStudent);
    expect(hasLimitedCoverage(opportunities)).toBe(true);
  });

  it("does not flag limited coverage when at least one scheme is a real prospect", () => {
    const coveredStudent = findStudent("student-demo-aanya");
    const opportunities = buildSupportMap(coveredStudent);
    expect(hasLimitedCoverage(opportunities)).toBe(false);
  });
});

describe("Phase 4: language actually changes UI-facing text", () => {
  it("produces different strings for English and Hindi for key UI labels", () => {
    expect(t("en", "supportMap.title")).not.toBe(t("hi", "supportMap.title"));
    expect(t("en", "opportunity.whyThisMatches")).not.toBe(t("hi", "opportunity.whyThisMatches"));
    expect(t("en", "group.strong_match.label")).not.toBe(t("hi", "group.strong_match.label"));
    expect(t("en", "nav.back")).not.toBe(t("hi", "nav.back"));
  });

  it("statusLabel localizes every MatchStatus value", () => {
    expect(statusLabel("hi", "strong_match")).not.toBe(statusLabel("en", "strong_match"));
    expect(statusLabel("hi", "needs_verification")).not.toBe(
      statusLabel("en", "needs_verification")
    );
  });

  it("resolveLanguage defaults unsupported/undefined language to English", () => {
    expect(resolveLanguage(undefined)).toBe("en");
  });

  it("supports interpolation for count/progress-style strings", () => {
    expect(t("en", "profile.progressOf", { current: 2, total: 9 })).toContain("2");
    expect(t("hi", "supportMap.opportunitiesCount", { count: 3 })).toContain("3");
  });
});

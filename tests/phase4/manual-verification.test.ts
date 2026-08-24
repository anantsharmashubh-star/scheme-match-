import { describe, expect, it } from "vitest";
import { buildSyntheticProfile } from "@/lib/support-map/demo-profile";
import { buildSupportMap } from "@/lib/support-map/matching";
import {
  applyEducationStage,
  applyIncomeRange,
  toSafeProfileDraft
} from "@/lib/onboarding/profile";
import { t } from "@/lib/i18n/translations";
import type { OnboardingProfile } from "@/types/onboarding";

// This is not a unit assertion file — it's a readable trace of the exact
// two verification profiles requested, printed for manual inspection.
describe("Manual verification trace: Profile A vs Profile B", () => {
  it("Profile A: Hindi, Rajasthan, Class 12", () => {
    let profile: OnboardingProfile = { interfaceLanguage: "hi", stateCode: "RJ" };
    profile = applyEducationStage(profile, "class_12");
    profile = applyIncomeRange(profile, "below_180k");

    const student = buildSyntheticProfile(toSafeProfileDraft(profile));
    const opportunities = buildSupportMap(student);

    console.log("\n--- PROFILE A (Hindi / Rajasthan / Class 12) ---");
    console.log("student.state:", student.state);
    console.log("student.educationLevel:", student.educationLevel);
    console.log("localized heading:", t(profile.interfaceLanguage, "supportMap.title"));
    console.log(
      "opportunities:",
      opportunities.map((o) => `${o.scheme.id} -> ${o.groupId} (${o.result.status})`)
    );

    expect(student.state).toBe("Rajasthan");
    const continuation = opportunities.find((o) => o.scheme.id === "demo-school-continuation-grant");
    expect(continuation?.result.status).not.toBe("not_currently_a_match");
  });

  it("Profile B: English, Maharashtra, College", () => {
    let profile: OnboardingProfile = { interfaceLanguage: "en", stateCode: "MH" };
    profile = applyEducationStage(profile, "college");
    profile = applyIncomeRange(profile, "below_180k");

    const student = buildSyntheticProfile(toSafeProfileDraft(profile));
    const opportunities = buildSupportMap(student);

    console.log("\n--- PROFILE B (English / Maharashtra / College) ---");
    console.log("student.state:", student.state);
    console.log("student.educationLevel:", student.educationLevel);
    console.log("student.annualFamilyIncome:", student.annualFamilyIncome);
    console.log("localized heading:", t(profile.interfaceLanguage, "supportMap.title"));
    console.log(
      "opportunities:",
      opportunities.map((o) => `${o.scheme.id} -> ${o.groupId} (${o.result.status})`)
    );
    const merit = opportunities.find((o) => o.scheme.id === "demo-state-merit-aid");
    console.log(
      "merit-aid rule detail:",
      merit?.result.failedRules.map((r) => r.reason),
      merit?.result.uncertainRules.map((r) => r.reason)
    );

    expect(student.state).toBe("Maharashtra");
    // State and income both satisfy the real rules; marks weren't answered
    // so this correctly lands as needs_verification, not a hard failure.
    expect(merit?.result.status).not.toBe("not_currently_a_match");
  });

  it("Profile A and Profile B produce different Support Maps", () => {
    let a: OnboardingProfile = { stateCode: "RJ" };
    a = applyEducationStage(a, "class_12");
    const studentA = buildSyntheticProfile(toSafeProfileDraft(a));

    let b: OnboardingProfile = { stateCode: "MH" };
    b = applyEducationStage(b, "college");
    const studentB = buildSyntheticProfile(toSafeProfileDraft(b));

    const mapA = buildSupportMap(studentA).map((o) => o.groupId).join(",");
    const mapB = buildSupportMap(studentB).map((o) => o.groupId).join(",");

    console.log("\nProfile A grouping:", mapA);
    console.log("Profile B grouping:", mapB);

    expect(mapA).not.toBe(mapB);
  });
});

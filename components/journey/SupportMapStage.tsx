"use client";

import {
  buildSupportMap,
  type SupportMapGroupId
} from "@/lib/support-map/matching";
import { incomeRangeForValue } from "@/lib/onboarding/profile";
import { incomeRangeOptions, labelForValue } from "@/lib/onboarding/options";
import { OpportunityCard } from "@/components/scheme/OpportunityCard";
import type { StudentProfile } from "@/types/student";

const supportMapGroups: {
  id: SupportMapGroupId;
  label: string;
  note: string;
}[] = [
  {
    id: "strong_match",
    label: "Strong match",
    note: "Worth exploring first based on the information provided."
  },
  {
    id: "needs_verification",
    label: "Needs verification",
    note: "Promising, but one or more details need checking."
  },
  {
    id: "prepare_for_later",
    label: "Prepare for later",
    note: "Useful to keep on the path while gathering information."
  },
  {
    id: "not_currently_a_match",
    label: "Not currently a match",
    note: "Shown when the reason helps explain the path."
  }
];

type SupportMapStageProps = {
  student: StudentProfile;
  onRestart: () => void;
};

export function SupportMapStage({ student, onRestart }: SupportMapStageProps) {
  const opportunities = buildSupportMap(student);
  const visibleGroups = supportMapGroups
    .map((group) => ({
      ...group,
      opportunities: opportunities.filter((item) => item.groupId === group.id)
    }))
    .filter((group) => {
      if (group.id === "not_currently_a_match") {
        return group.opportunities.length > 0;
      }

      return true;
    });

  return (
    <section className="support-map-stage" aria-labelledby="support-map-title">
      <div className="support-map-hero">
        <div>
          <p className="brand-kicker">SchemeMatch</p>
          <h1 id="support-map-title">Your path to education support</h1>
          <p className="lead">
            We found opportunities worth exploring based on the information you provided.
          </p>
        </div>
        <div className="path-summary" aria-label="Demo profile summary">
          <span>Demo student profile</span>
          <strong>{student.state}</strong>
          <small>
            {labelFor(student.educationLevel)} •{" "}
            {labelForValue(incomeRangeOptions, incomeRangeForValue(student.annualFamilyIncome)) ??
              "Income needs verification"}
          </small>
          <button className="text-button" type="button" onClick={onRestart}>
            Restart
          </button>
        </div>
      </div>

      <div className="support-path" aria-label="Personalized opportunity pathway">
        {visibleGroups.map((group, groupIndex) => (
          <section className="path-group" key={group.id} aria-labelledby={`${group.id}-title`}>
            <div className="path-group-marker" aria-hidden="true">
              <span>{groupIndex + 1}</span>
            </div>
            <div className="path-group-content">
              <div className="path-group-heading">
                <div>
                  <h2 id={`${group.id}-title`}>{group.label}</h2>
                  <p>{group.note}</p>
                </div>
                <span>{group.opportunities.length} demo</span>
              </div>

              {group.opportunities.length > 0 ? (
                <div className="opportunity-grid">
                  {group.opportunities.map((opportunity, index) => (
                    <OpportunityCard
                      opportunity={opportunity}
                      key={opportunity.scheme.id}
                      index={index}
                    />
                  ))}
                </div>
              ) : (
                <div className="empty-path-card">
                  No demo opportunities currently sit in this part of the path.
                </div>
              )}
            </div>
          </section>
        ))}
      </div>

      <p className="privacy-note">
        Prototype • Synthetic data • Not affiliated with or approved by any government body.
        Results are deterministic demo guidance, not official eligibility.
      </p>
    </section>
  );
}

function labelFor(value?: string) {
  if (!value) {
    return undefined;
  }

  return value
    .split("_")
    .join(" ")
    .replace(/\b\w/g, (letter) => letter.toUpperCase());
}

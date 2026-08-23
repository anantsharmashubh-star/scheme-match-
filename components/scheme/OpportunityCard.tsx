"use client";

import type { CSSProperties } from "react";
import Link from "next/link";
import type { SupportMapOpportunity } from "@/lib/support-map/matching";

export function OpportunityCard({
  opportunity,
  index
}: {
  opportunity: SupportMapOpportunity;
  index: number;
}) {
  const { scheme, result } = opportunity;

  return (
    <Link
      className="opportunity-card"
      data-status={result.status}
      href={`/scheme/${scheme.id}`}
      style={{ "--stagger": `${index * 70}ms` } as CSSProperties}
    >
      <div className="opportunity-topline">
        <span className="status-chip">{opportunity.statusLabel}</span>
        <span className="deadline-chip">{result.deadlineLabel}</span>
      </div>
      <div>
        <h3>{scheme.title}</h3>
        <p className="provider">{scheme.providerName}</p>
      </div>
      <p className="benefit-summary">{scheme.benefitSummary}</p>

      <div className="card-section">
        <strong>Why this is on your path</strong>
        <ul>
          {opportunity.reasons.map((reason) => (
            <li key={reason}>{reason}</li>
          ))}
        </ul>
      </div>

      {opportunity.attentionItems.length > 0 && (
        <div className="attention-strip">
          <strong>Needs attention</strong>
          <span>{opportunity.attentionItems.slice(0, 2).join(" • ")}</span>
        </div>
      )}

      <div className="next-action-row">
        <span>{opportunity.nextAction}</span>
        <span aria-hidden="true">→</span>
      </div>
    </Link>
  );
}

"use client";

import type { CSSProperties } from "react";
import Link from "next/link";
import type { SupportMapOpportunity } from "@/lib/support-map/matching";
import { statusLabel, t } from "@/lib/i18n/translations";
import { BenefitIcon } from "@/components/icons/Icons";
import type { InterfaceLanguage } from "@/types/onboarding";

export function OpportunityCard({
  opportunity,
  index,
  language
}: {
  opportunity: SupportMapOpportunity;
  index: number;
  language?: InterfaceLanguage;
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
        <span className="status-chip">{statusLabel(language, result.status)}</span>
        <span className="deadline-chip">{result.deadlineLabel}</span>
      </div>
      <div className="opportunity-card-head">
        <span className="category-badge" aria-hidden="true">
          <BenefitIcon type={scheme.benefitType} />
        </span>
        <div>
          <h3>{scheme.title}</h3>
          <p className="provider">{scheme.providerName}</p>
        </div>
      </div>
      <p className="benefit-summary">{scheme.benefitSummary}</p>

      <div className="card-section">
        <strong>{t(language, "opportunity.whyThisMatches")}</strong>
        <ul>
          {opportunity.reasons.map((reason) => (
            <li key={reason}>{reason}</li>
          ))}
        </ul>
      </div>

      {opportunity.attentionItems.length > 0 && (
        <div className="attention-strip">
          <strong>{t(language, "opportunity.needsAttention")}</strong>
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

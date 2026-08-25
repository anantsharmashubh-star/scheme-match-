"use client";

import { StepIcon } from "@/components/icons/Icons";
import type { LabeledOption } from "@/lib/onboarding/options";

type ProfileQuestionProps<TValue extends string> = {
  stepId: string;
  eyebrow: string;
  title: string;
  helper: string;
  options: LabeledOption<TValue>[];
  selectedValue?: TValue;
  onSelect: (value: TValue) => void;
};

export function ProfileQuestion<TValue extends string>({
  stepId,
  eyebrow,
  title,
  helper,
  options,
  selectedValue,
  onSelect
}: ProfileQuestionProps<TValue>) {
  return (
    <>
      <div className="step-header">
        <span className="step-icon">
          <StepIcon id={stepId} />
        </span>
        <p className="eyebrow">{eyebrow}</p>
      </div>
      <h2 id="profile-title">{title}</h2>
      <p className="helper">{helper}</p>

      <div className="option-grid">
        {options.map((option) => {
          const selected = selectedValue === option.value;

          return (
            <button
              className="option-card"
              data-selected={selected}
              type="button"
              key={option.value}
              onClick={() => onSelect(option.value)}
            >
              <span>{option.label}</span>
              {option.helper && <small>{option.helper}</small>}
            </button>
          );
        })}
      </div>
    </>
  );
}

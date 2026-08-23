"use client";

import { StatePicker } from "./StatePicker";

type StateQuestionProps = {
  eyebrow: string;
  title: string;
  helper: string;
  value?: string;
  onSelect: (stateCode: string) => void;
};

export function StateQuestion({ eyebrow, title, helper, value, onSelect }: StateQuestionProps) {
  return (
    <>
      <p className="eyebrow">{eyebrow}</p>
      <h2 id="profile-title">{title}</h2>
      <p className="helper">{helper}</p>

      <div className="state-question-wrap">
        <StatePicker value={value} onSelect={onSelect} />
      </div>
    </>
  );
}

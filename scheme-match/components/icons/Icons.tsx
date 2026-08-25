import type { SVGProps } from "react";

type IconProps = SVGProps<SVGSVGElement>;

const base: IconProps = {
  width: 20,
  height: 20,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.7,
  strokeLinecap: "round",
  strokeLinejoin: "round",
  "aria-hidden": true
};

export function LanguageIcon(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <circle cx="12" cy="12" r="9" />
      <path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18" />
    </svg>
  );
}

export function RelationshipIcon(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <circle cx="9" cy="8" r="3.2" />
      <circle cx="17" cy="9.5" r="2.4" />
      <path d="M3.5 20c0-3.3 2.5-5.5 5.5-5.5s5.5 2.2 5.5 5.5M15 20c0-2.4 1.6-4.2 3.9-4.6" />
    </svg>
  );
}

export function EducationStageIcon(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <path d="M2.5 9.5 12 5l9.5 4.5-9.5 4.5-9.5-4.5Z" />
      <path d="M6.5 11.5v4c0 1.4 2.5 2.5 5.5 2.5s5.5-1.1 5.5-2.5v-4" />
    </svg>
  );
}

export function LocationIcon(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <path d="M12 21s7-6.6 7-11.5A7 7 0 0 0 5 9.5C5 14.4 12 21 12 21Z" />
      <circle cx="12" cy="9.5" r="2.4" />
    </svg>
  );
}

export function InstitutionIcon(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <path d="M4 21V10.5L12 5l8 5.5V21" />
      <path d="M9 21v-6h6v6M4 21h16" />
    </svg>
  );
}

export function IncomeIcon(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <circle cx="12" cy="12" r="8.5" />
      <path d="M9.5 9.2c0-1.1 1-2 2.5-2s2.5.7 2.5 1.7c0 2.3-5 1.4-5 3.7 0 1 1 1.8 2.5 1.8s2.5-.8 2.5-1.9M12 6.3v1M12 16.7v1" />
    </svg>
  );
}

export function PerformanceIcon(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <path d="M4 20V10M11 20V4M18 20v-7" />
      <path d="M2.5 20h19" />
    </svg>
  );
}

export function CategoryIcon(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <path d="M11.5 3h5.7a2 2 0 0 1 2 2v5.7a2 2 0 0 1-.6 1.4l-8 8a2 2 0 0 1-2.8 0l-5.9-5.9a2 2 0 0 1 0-2.8l8-8a2 2 0 0 1 1.6-.4Z" />
      <circle cx="15" cy="8" r="1.4" fill="currentColor" stroke="none" />
    </svg>
  );
}

export function GoalIcon(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <circle cx="12" cy="12" r="9" />
      <circle cx="12" cy="12" r="4.5" />
      <circle cx="12" cy="12" r="0.9" fill="currentColor" stroke="none" />
    </svg>
  );
}

export function SummaryIcon(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <rect x="5" y="3.5" width="14" height="17" rx="2.2" />
      <path d="M9 8.5h6M9 12h6M9 15.5h4" />
    </svg>
  );
}

export function ScholarshipIcon(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <path d="M2.5 9.5 12 5l9.5 4.5-9.5 4.5-9.5-4.5Z" />
      <path d="M6.5 11.5v4c0 1.4 2.5 2.5 5.5 2.5s5.5-1.1 5.5-2.5v-4" />
    </svg>
  );
}

export function FeeSupportIcon(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <rect x="3" y="6" width="18" height="12" rx="2" />
      <path d="M3 10.5h18M7 14.5h4" />
    </svg>
  );
}

export function HostelIcon(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <path d="M4 21V10.5L12 5l8 5.5V21" />
      <path d="M9 21v-6h6v6" />
    </svg>
  );
}

export function ExamFeeIcon(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <path d="M6 3.5h9l3 3V20.5H6Z" />
      <path d="M9 9.5h6M9 13h6M9 16.5h4" />
    </svg>
  );
}

export function MentorshipIcon(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <circle cx="8.5" cy="8" r="3" />
      <path d="M3 19c0-2.9 2.5-5 5.5-5s5.5 2.1 5.5 5" />
      <path d="M15.5 6.5c1.6.4 2.5 1.6 2.5 3s-1 2.7-2.7 3" />
    </svg>
  );
}

export function OtherBenefitIcon(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <circle cx="12" cy="12" r="9" />
      <path d="M9.3 9.6a2.7 2.7 0 0 1 5.2.9c0 1.9-2.5 1.7-2.5 3.5M12 17.2v.1" />
    </svg>
  );
}

export function AlertIcon(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <path d="M12 3.5 21.5 20h-19L12 3.5Z" />
      <path d="M12 10v4.2M12 17v.1" />
    </svg>
  );
}

export function EmptyPathIcon(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <circle cx="12" cy="12" r="9" strokeDasharray="2.5 3.5" />
      <path d="M9 12h6" />
    </svg>
  );
}

const stepIcons = {
  language: LanguageIcon,
  relationship: RelationshipIcon,
  educationStage: EducationStageIcon,
  state: LocationIcon,
  institutionType: InstitutionIcon,
  incomeRange: IncomeIcon,
  academicPerformance: PerformanceIcon,
  category: CategoryIcon,
  educationGoal: GoalIcon,
  summary: SummaryIcon
} as const;

export type StepIconId = keyof typeof stepIcons;

export function StepIcon({ id, ...props }: { id: string } & IconProps) {
  const Icon = stepIcons[id as StepIconId] ?? SummaryIcon;
  return <Icon {...props} />;
}

const benefitIcons = {
  scholarship: ScholarshipIcon,
  fee_support: FeeSupportIcon,
  hostel: HostelIcon,
  exam_fee: ExamFeeIcon,
  mentorship: MentorshipIcon,
  other: OtherBenefitIcon
} as const;

export function BenefitIcon({ type, ...props }: { type: string } & IconProps) {
  const Icon = benefitIcons[type as keyof typeof benefitIcons] ?? OtherBenefitIcon;
  return <Icon {...props} />;
}

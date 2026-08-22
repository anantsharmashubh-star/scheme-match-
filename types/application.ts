export type ApplicationStatus =
  | "draft"
  | "ready_for_review"
  | "mock_submitted"
  | "mock_received"
  | "mock_under_review"
  | "mock_needs_changes"
  | "mock_approved"
  | "mock_rejected";

export type RequirementDocument = {
  requirementId: string;
  label: string;
  status: "available" | "missing" | "unknown";
  mockOnly: true;
};

export type ApplicationAnswer = {
  questionId: string;
  answer: string;
  generatedBy?: "student" | "system";
};

export type Application = {
  id: string;
  studentId: string;
  schemeId: string;
  status: ApplicationStatus;
  answers: ApplicationAnswer[];
  attachedMockDocuments: RequirementDocument[];
  createdAt: string;
  updatedAt: string;
  mockSubmissionId?: string;
};

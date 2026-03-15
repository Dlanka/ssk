import { LearnerProfile } from "./learner";

export type OnboardingOption = {
  optionId: number;
  answerCode: string;
  text: string;
  description: string;
  imageUrl: string;
  isSelected?: boolean;
  isFlippable?: boolean;
};

export type OnboardingStep = {
  stepNumber: number;
  stepKey: string;
  title: string;
  stepName?: string;
  description: string;
  options: OnboardingOption[];
  status?: "completed" | "active" | "upcoming";
};

export type OnboardingAnswer = {
  [key: string]: string[];
};

/** Client-facing onboarding state (used by store and wizard). */
export interface OnboardingResponse {
  isCompleted: boolean;
  steps: OnboardingStep[];
  savedAnswers: OnboardingAnswer;
  currentActive?: string;
}

/** Raw step from onboarding state API (per-flow). */
export type OnboardingFlowStep = {
  stepId: number;
  stepNumber: number;
  displayOrder: number;
  stepKey: string;
  stepName: string;
  title: string;
  description: string;
  isRequired: boolean;
  savedAnswer: string[] | null;
  options: OnboardingOption[];
};

/** Single flow in onboarding state API (by role). */
export type OnboardingFlow = {
  flowRoleId: number;
  name: string;
  isCompleted: boolean;
  steps: OnboardingFlowStep[];
};

/** Raw API response for GET /api/onboarding/state (backend). */
export interface OnboardingStateApiResponse {
  globalIsCompleted: boolean;
  flows: OnboardingFlow[];
}
export interface saveStepRequest {
  stepKey: string;
  selectedValues: string[];
}
export interface saveStepResponse {
  success: boolean;
  data: {
    flowRoleId: number;
    isFlowCompleted: boolean;
    globalIsCompleted: boolean;
    nextStepKey: string | null;
  };
}

export interface CompleteOnboardingResponse {
  success: boolean;
  data: LearnerProfile;
}

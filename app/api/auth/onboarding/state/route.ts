import { api } from "@/lib/axios";
import {
  OnboardingResponse,
  OnboardingStateApiResponse,
  OnboardingStep,
} from "@/types/onboarding";
import { successResponse, errorResponse } from "@/utils/response";

function mapFlowToOnboardingResponse(flow: {
  isCompleted: boolean;
  steps: OnboardingStateApiResponse["flows"][number]["steps"];
}): OnboardingResponse {
  const steps: OnboardingStep[] = flow.steps.map((s) => ({
    stepNumber: s.stepNumber,
    stepKey: s.stepKey,
    title: s.title,
    stepName: s.stepName,
    description: s.description,
    options: s.options,
  }));

  const savedAnswers: OnboardingResponse["savedAnswers"] = {};
  let currentActive: string | undefined;
  for (const s of flow.steps) {
    const codes = Array.isArray(s.savedAnswer)
      ? s.savedAnswer.filter((c) => typeof c === "string" && c.trim())
      : [];
    savedAnswers[s.stepKey] = codes;
    if (currentActive === undefined && (!s.savedAnswer || codes.length === 0)) {
      currentActive = s.stepKey;
    }
  }

  return {
    isCompleted: flow.isCompleted,
    steps,
    savedAnswers,
    currentActive,
  };
}

export async function GET() {
  try {
    const [stateResponse, meResponse] = await Promise.all([
      api.get<OnboardingStateApiResponse>("/api/onboarding/state"),
      api.get("/api/auth/me"),
    ]);

    const apiData = stateResponse.data;
    const userType = meResponse.data?.userType;

    if (!apiData?.flows?.length) {
      return successResponse({
        isCompleted: apiData?.globalIsCompleted ?? false,
        steps: [],
        savedAnswers: {},
      } satisfies OnboardingResponse);
    }

    const flow =
      userType != null
        ? apiData.flows.find((f) => f.flowRoleId === userType) ??
          apiData.flows[0]
        : apiData.flows[0];

    const data: OnboardingResponse = mapFlowToOnboardingResponse(flow);

    return successResponse(data);
  } catch (error) {
    return errorResponse(error);
  }
}

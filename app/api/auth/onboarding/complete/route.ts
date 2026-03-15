import { api } from "@/lib/axios";
import { CompleteOnboardingResponse } from "@/types/onboarding";
import { errorResponse, successResponse } from "@/utils/response";

export async function POST() {
  try {
    const response = await api.post<CompleteOnboardingResponse>(
      "/api/onboarding/complete",
      {}
    );
    return successResponse(response.data);
  } catch (error) {
    return errorResponse(error);
  }
}

import { clientAxios } from "@/lib/clientAxios";
import {
  CompleteOnboardingResponse,
  OnboardingResponse,
  saveStepRequest,
  saveStepResponse,
} from "@/types/onboarding";

export class OnboardingService {
  static async getOnboardingState(): Promise<OnboardingResponse> {
    const response = await clientAxios.get<{
      success: boolean;
      data: OnboardingResponse;
    }>("/api/auth/onboarding/state");

    if (!response.data.success || !response.data.data) {
      throw new Error("Failed to fetch onboarding state");
    }

    return response.data.data;
  }

  static async saveStep(data: saveStepRequest): Promise<saveStepResponse> {
    const response = await clientAxios.post<saveStepResponse>(
      "/api/auth/onboarding/saveStep",
      data
    );

    return response.data;
  }

  static async completeOnboarding(): Promise<CompleteOnboardingResponse> {
    const response = await clientAxios.post<CompleteOnboardingResponse>(
      "/api/auth/onboarding/complete",
      null
    );

    if (!response.data.success || !response.data.data) {
      throw new Error("Failed to complete onboarding");
    }

    return response.data;
  }
}

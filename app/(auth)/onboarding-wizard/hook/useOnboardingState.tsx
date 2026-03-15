"use client";

import { OnboardingService } from "@/services/auth/onboarding.service";
import { useQuery } from "@tanstack/react-query";

export const useOnboardingState = () => {
  return useQuery({
    queryKey: ["onboarding-state"],
    queryFn: () => OnboardingService.getOnboardingState(),
  });
};

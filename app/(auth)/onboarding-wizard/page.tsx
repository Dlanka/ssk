"use client";

import React from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { useMutation } from "@tanstack/react-query";

import Layout from "./components/Layout";
import StepContent from "./components/StepContent";
import { useOnboardingState } from "./hook/useOnboardingState";
import { Loader } from "@/components/ui";
import { useAuthStore } from "@/stores/auth.store";
import { useOnboardingStore } from "./store/onboarding.store";
import {
  CompleteOnboardingResponse,
  saveStepRequest,
  saveStepResponse,
} from "@/types/onboarding";
import { OnboardingService } from "@/services/auth/onboarding.service";
import { getErrorMessage } from "@/utils/error-handler";
import { useLearnerProfileStore } from "@/stores/learner-profile.store";
import { useJourneyStartModalStore } from "@/stores/journey-start-modal.store";
import { useAuthMe } from "@/hooks";

/**
 * Main onboarding wizard page component.
 * Handles the onboarding flow, step navigation, and saving user selections.
 * Manages user authentication state and redirects to dashboard when onboarding is completed.
 * @returns JSX element representing the onboarding wizard page
 */
export default function OnboardingWizardPage() {
  const router = useRouter();
  const currentActiveStep = useOnboardingStore((s) => s.getCurrentActiveStep());
  const setOnboardingState = useOnboardingStore((s) => s.setOnboardingState);
  const goToPreviousStep = useOnboardingStore((s) => s.goToPreviousStep);
  const goToNextStep = useOnboardingStore((s) => s.goToNextStep);
  const getSelectedValues = useOnboardingStore((s) => s.getSelectedValues);
  const isLastStep = useOnboardingStore((s) => s.isLastStep);
  const openJourneyStartModal = useJourneyStartModalStore((s) => s.open);

  const [isInternalLoading, setIsInternalLoading] =
    React.useState<boolean>(true);

  const setUser = useAuthStore((s) => s.setUser);
  const clearUser = useAuthStore((s) => s.clearUser);
  const setLearnerProfile = useLearnerProfileStore((s) => s.setProfile);
  const { data: user, isLoading: isUserLoading } = useAuthMe();

  const { data: onboardingState, isLoading: isOnboardingStateLoading } =
    useOnboardingState();

  /**
   * Effect hook to update user state in auth store when current user data is available.
   * Syncs the current user data from the API with the authentication store.
   */
  React.useEffect(() => {
    if (user?.userId) {
      setUser(user);

      if (user.isOnboardingCompleted) {
        router.push("/");
        return;
      }
    }
  }, [user, setUser, router]);

  /**
   * Effect hook to handle onboarding state initialization and completion.
   * Redirects to dashboard if onboarding is already completed.
   * Initializes the onboarding store with API data when available.
   */
  React.useEffect(() => {
    // If the onboarding is completed, redirect to the dashboard
    if (onboardingState?.isCompleted) {
      setIsInternalLoading(false);
      router.push("/");
      return;
    }

    // If the onboarding state is loaded, set the steps in the store
    if (onboardingState) {
      // Set the onboarding state in the store
      setOnboardingState(onboardingState);
      setIsInternalLoading(false);
    }
  }, [onboardingState, router, setOnboardingState]);

  /**
   * Mutation hook for completing the onboarding process.
   * Handles the final API call to mark onboarding as completed.
   * Redirects to dashboard on successful completion.
   * Shows error toast if the completion operation fails.
   */
  const completeOnboardingMutation = useMutation({
    mutationFn: async () => {
      return OnboardingService.completeOnboarding();
    },
    onSuccess: (res: CompleteOnboardingResponse) => {
      if (res.success) {
        if (res.data) {
          setLearnerProfile(res.data);
          openJourneyStartModal();
          clearUser();
        }
        router.push("/");
        return;
      }
    },
    onError: (error) => {
      toast.error(getErrorMessage(error));
    },
  });

  /**
   * Mutation hook for saving the current step's selected values.
   * Handles API call to save step data and manages navigation after successful save.
   * Shows error toast if the save operation fails.
   */
  const saveStepMutation = useMutation({
    /**
     * Mutation function that calls the API to save the step data.
     * @param data - The step data containing stepKey and selectedValues
     * @returns Promise resolving to the save step response
     */
    mutationFn: async (data: saveStepRequest) => {
      return OnboardingService.saveStep(data);
    },
    /**
     * Success callback executed when the step is successfully saved.
     * Redirects to dashboard if on last step and all steps are completed.
     * Otherwise, navigates to the next step.
     * @param data - The response data from the save step API
     */
    onSuccess: (res: saveStepResponse) => {
      if (isLastStep() && res.data.isFlowCompleted) {
        completeOnboardingMutation.mutate();
        return;
      }

      goToNextStep();
    },
    /**
     * Error callback executed when the save operation fails.
     * Displays an error toast notification with the error message.
     * @param error - The error object from the failed API call
     */
    onError: (error) => {
      toast.error(getErrorMessage(error));
    },
  });

  /**
   * Handler function for the next step button click.
   * Gets the selected values for the current step and triggers the save mutation.
   * The mutation will handle navigation to the next step upon success.
   */
  const handleNextStep = () => {
    saveStepMutation.mutate(getSelectedValues(currentActiveStep.stepKey));
  };

  //
  if (isUserLoading || isOnboardingStateLoading || isInternalLoading) {
    return <Loader isFullScreen />;
  }

  if (onboardingState?.isCompleted) {
    return null;
  }

  return (
    <Layout
      onBack={goToPreviousStep}
      onNext={handleNextStep}
      isSaving={saveStepMutation.isPending}
    >
      {currentActiveStep?.stepKey ? (
        <StepContent key={currentActiveStep?.stepKey} />
      ) : null}
    </Layout>
  );
}

"use client";

import { create } from "zustand";
import { produce } from "immer";
import { OnboardingResponse, OnboardingStep } from "@/types/onboarding";

interface OnboardingState {
  currentActiveStep: string;
  steps: OnboardingStep[];
  setOnboardingState: (data: OnboardingResponse) => void;
  getCurrentActiveStep: () => OnboardingStep;
  toggleOption: (stepKey: string, optionId: number) => void;
  getSelectedValues: (stepKey: string) => {
    stepKey: string;
    selectedValues: string[];
  };
  canGoBack: () => boolean;
  goToPreviousStep: () => void;
  canGoNext: () => boolean;
  goToNextStep: () => void;
  isLastStep: () => boolean;
  isAllStepsCompleted: () => boolean;
}

export const useOnboardingStore = create<OnboardingState>((set, get) => ({
  currentActiveStep: "",
  steps: [],

  /**
   * Sets the onboarding state from API response data.
   * Maps saved answers to steps, marks options as selected, and determines the active step.
   * @param data - The onboarding response data from the API
   */
  setOnboardingState: (data: OnboardingResponse) => {
    /**
     * Helper function to parse saved answer codes for a given step.
     * Handles both array and JSON string formats, with error handling.
     * @param stepKey - The key of the step to get saved answers for
     * @returns Array of answer codes (filtered to remove empty strings)
     */
    const parseSavedAnswerCodes = (stepKey: string): string[] => {
      let savedAnswerCodes = data.savedAnswers[stepKey] || [];

      if (!Array.isArray(savedAnswerCodes)) {
        try {
          const parsed = JSON.parse(savedAnswerCodes);
          savedAnswerCodes = Array.isArray(parsed) ? parsed : [];
        } catch {
          savedAnswerCodes = [];
        }
      }

      return savedAnswerCodes.filter((code: string) => code.trim());
    };

    set(
      produce((state: OnboardingState) => {
        // Map saved answers to steps and mark options as selected
        state.steps = data.steps.map((step) => {
          const savedAnswerCodes = parseSavedAnswerCodes(step.stepKey);

          const mappedOptions = step.options.map((option) => ({
            ...option,
            isSelected: savedAnswerCodes.includes(option.answerCode),
          }));

          const status = savedAnswerCodes.length > 0 ? "completed" : "upcoming";

          return {
            ...step,
            label: step.stepName,
            status: status as "completed" | "upcoming" | "active",
            options: mappedOptions,
          };
        });

        // Determine which step should be active
        const allCompleted =
          state.steps.length > 0 &&
          state.steps.every((step) => step.status === "completed");

        if (allCompleted) {
          // If all steps are completed, set the last one as active
          state.steps[state.steps.length - 1].status = "active";
        } else if (data.currentActive) {
          // Use the currentActive stepKey from the response
          const activeStep = state.steps.find(
            (step) => step.stepKey === data.currentActive
          );
          if (activeStep) {
            activeStep.status = "active";
          }
        } else {
          // Fallback: Set the first upcoming step to active
          const firstUpcomingStep = state.steps.find(
            (step) => step.status === "upcoming"
          );
          if (firstUpcomingStep) {
            firstUpcomingStep.status = "active";
          }
        }

        // Set the current active step key
        const activeStep = state.steps.find((step) => step.status === "active");
        state.currentActiveStep = activeStep?.stepKey || "";
      })
    );
  },

  /**
   * Gets the currently active step from the store.
   * Returns the step matching currentActiveStep if set, otherwise returns the first upcoming step.
   * @returns The current active onboarding step
   */
  getCurrentActiveStep: () => {
    const state = get();
    const { currentActiveStep, steps } = state;

    if (currentActiveStep) {
      return steps.find(
        (step) => step.stepKey === currentActiveStep
      ) as OnboardingStep;
    }

    return steps.find((step) => step.status === "upcoming") as OnboardingStep;
  },

  /**
   * Toggles the selection state of an option within a specific step.
   * Uses Immer's produce function for immutable state updates.
   * @param stepKey - The key of the step containing the option
   * @param optionId - The ID of the option to toggle
   */
  toggleOption: (stepKey: string, optionId: number) => {
    set(
      produce((state: OnboardingState) => {
        const step = state.steps.find((step) => step.stepKey === stepKey);
        if (step) {
          const option = step.options.find(
            (option) => option.optionId === optionId
          );
          if (option) {
            option.isSelected = !option.isSelected;
          }
        }
      })
    );
  },

  /**
   * Gets the selected values (answer codes) for a specific step.
   * Returns an object with stepKey and array of selected answer codes.
   * @param stepKey - The key of the step to get selected values for
   * @returns Object containing stepKey and selectedValues array
   */
  getSelectedValues: (stepKey: string) => {
    const state = get();
    const step = state.steps.find((step) => step.stepKey === stepKey);

    if (!step) {
      return {
        stepKey,
        selectedValues: [],
      };
    }

    const selectedValues = step.options
      .filter((option) => option.isSelected)
      .map((option) => option.answerCode);

    return {
      stepKey,
      selectedValues,
    };
  },

  /**
   * Checks if the back button should be enabled.
   * Returns true if there's a previous step available (not on the first step).
   * @returns Boolean indicating if back navigation is allowed
   */
  canGoBack: () => {
    const state = get();
    const { currentActiveStep, steps } = state;

    if (steps.length === 0) {
      return false;
    }

    // If we have a current active step, find its index
    if (currentActiveStep) {
      const currentIndex = steps.findIndex(
        (step) => step.stepKey === currentActiveStep
      );
      // Back is enabled if we're not on the first step (index > 0)
      return currentIndex > 0;
    }

    // If no current active step, find the first active/upcoming step
    const activeStep = steps.find(
      (step) => step.status === "active" || step.status === "upcoming"
    );
    if (activeStep) {
      const currentIndex = steps.findIndex(
        (step) => step.stepKey === activeStep.stepKey
      );
      return currentIndex > 0;
    }

    // Default: disable back if we can't determine the current step
    return false;
  },

  /**
   * Handles navigation to the previous step.
   * Updates the current step status and sets the previous step as active.
   * Uses Immer's produce function for immutable state updates.
   */
  goToPreviousStep: () => {
    set(
      produce((state: OnboardingState) => {
        const { currentActiveStep, steps } = state;

        if (steps.length === 0) {
          return;
        }

        // Find the current active step index
        let currentIndex = -1;
        if (currentActiveStep) {
          currentIndex = steps.findIndex(
            (step) => step.stepKey === currentActiveStep
          );
        } else {
          // Fallback: find the first active step
          const activeStep = steps.find(
            (step) => step.status === "active" || step.status === "upcoming"
          );
          if (activeStep) {
            currentIndex = steps.findIndex(
              (step) => step.stepKey === activeStep.stepKey
            );
          }
        }

        // If we're not on the first step, go back
        if (currentIndex > 0) {
          const currentStep = steps[currentIndex];
          const previousStep = steps[currentIndex - 1];

          // Update current step status based on whether it has selected values
          const hasSelectedValues = currentStep.options.some(
            (option) => option.isSelected
          );
          currentStep.status = hasSelectedValues ? "completed" : "upcoming";

          // Set previous step as active
          previousStep.status = "active";
          state.currentActiveStep = previousStep.stepKey;
        }
      })
    );
  },

  /**
   * Checks if the next button should be enabled.
   * Returns true if there's a next step available (not on the last step).
   * @returns Boolean indicating if next navigation is allowed
   */
  canGoNext: () => {
    const state = get();
    const { currentActiveStep, steps } = state;

    if (steps.length === 0) {
      return false;
    }

    // If we have a current active step, find its index
    if (currentActiveStep) {
      const currentIndex = steps.findIndex(
        (step) => step.stepKey === currentActiveStep
      );
      // Next is enabled if we're not on the last step
      return currentIndex >= 0 && currentIndex < steps.length - 1;
    }

    // If no current active step, find the first active/upcoming step
    const activeStep = steps.find(
      (step) => step.status === "active" || step.status === "upcoming"
    );
    if (activeStep) {
      const currentIndex = steps.findIndex(
        (step) => step.stepKey === activeStep.stepKey
      );
      return currentIndex >= 0 && currentIndex < steps.length - 1;
    }

    // Default: disable next if we can't determine the current step
    return false;
  },

  /**
   * Handles navigation to the next step.
   * Updates the current step status and sets the next step as active.
   * Uses Immer's produce function for immutable state updates.
   */
  goToNextStep: () => {
    set(
      produce((state: OnboardingState) => {
        const { currentActiveStep, steps } = state;

        if (steps.length === 0) {
          return;
        }

        // Find the current active step index
        let currentIndex = -1;
        if (currentActiveStep) {
          currentIndex = steps.findIndex(
            (step) => step.stepKey === currentActiveStep
          );
        } else {
          // Fallback: find the first active step
          const activeStep = steps.find(
            (step) => step.status === "active" || step.status === "upcoming"
          );
          if (activeStep) {
            currentIndex = steps.findIndex(
              (step) => step.stepKey === activeStep.stepKey
            );
          }
        }

        // If we're not on the last step, go forward
        if (currentIndex >= 0 && currentIndex < steps.length - 1) {
          const currentStep = steps[currentIndex];
          const nextStep = steps[currentIndex + 1];

          // Update current step status based on whether it has selected values
          const hasSelectedValues = currentStep.options.some(
            (option) => option.isSelected
          );
          currentStep.status = hasSelectedValues ? "completed" : "upcoming";

          // Set next step as active
          nextStep.status = "active";
          state.currentActiveStep = nextStep.stepKey;
        }
      })
    );
  },

  /**
   * Checks if the current step is the last step in the onboarding flow.
   * Returns true if we're on the last step, false otherwise.
   * @returns Boolean indicating if we're on the last step
   */
  isLastStep: () => {
    const state = get();
    const { currentActiveStep, steps } = state;

    if (steps.length === 0) {
      return false;
    }

    // If we have a current active step, find its index
    if (currentActiveStep) {
      const currentIndex = steps.findIndex(
        (step) => step.stepKey === currentActiveStep
      );
      // We're on the last step if the index is the last index
      return currentIndex === steps.length - 1;
    }

    // If no current active step, find the first active/upcoming step
    const activeStep = steps.find(
      (step) => step.status === "active" || step.status === "upcoming"
    );
    if (activeStep) {
      const currentIndex = steps.findIndex(
        (step) => step.stepKey === activeStep.stepKey
      );
      return currentIndex === steps.length - 1;
    }

    // Default: return false if we can't determine the current step
    return false;
  },

  /**
   * Checks if all steps have at least one option selected (completed).
   * Returns true if every step has at least one option with isSelected: true, false otherwise.
   * @returns Boolean indicating if all steps are completed (have at least one option selected)
   */
  isAllStepsCompleted: () => {
    const state = get();
    const { steps } = state;

    if (steps.length === 0) {
      return false;
    }

    // Check if all steps have at least one option selected
    return steps.every((step) => {
      // If step has no options, consider it as not having any selected
      if (step.options.length === 0) {
        return false;
      }
      // Check if at least one option is selected
      return step.options.some((option) => option.isSelected === true);
    });
  },
}));

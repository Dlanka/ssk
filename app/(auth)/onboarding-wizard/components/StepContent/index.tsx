"use client";
import React, { useRef, useMemo, useLayoutEffect } from "react";
import { AnimatePresence, motion } from "motion/react";
import Card from "../Card";
import { useOnboardingStore } from "../../store/onboarding.store";

const slideVariants = {
  enter: (direction: "up" | "down") => ({
    y: direction === "up" ? 50 : -50,
    opacity: 0,
  }),
  center: {
    y: 0,
    opacity: 1,
  },
  exit: (direction: "up" | "down") => ({
    y: direction === "up" ? -50 : 50,
    opacity: 0,
  }),
};

/**
 * StepContent component displays the current active step's content.
 * Shows the step title, description, and selectable option cards.
 * Handles option selection through the onboarding store.
 * Includes slide up/down animations when navigating between steps.
 * @returns JSX element representing the step content with options
 */
const StepContent = () => {
  const currentActiveStep = useOnboardingStore((s) => s.getCurrentActiveStep());
  const steps = useOnboardingStore((s) => s.steps);
  const toggleOption = useOnboardingStore((s) => s.toggleOption);
  const previousStepKeyRef = useRef<string | null>(null);

  // Calculate direction synchronously based on step index change
  const direction = useMemo(() => {
    const previousStepKey = previousStepKeyRef.current;

    // Skip direction calculation on initial render
    if (previousStepKey === null) {
      return "up"; // Default for initial render
    }

    const currentIndex = steps.findIndex(
      (step) => step.stepKey === currentActiveStep.stepKey
    );
    const previousIndex = steps.findIndex(
      // eslint-disable-next-line -- Accessing ref in useMemo is necessary for animation direction calculation
      (step) => step.stepKey === previousStepKey
    );

    if (currentIndex > previousIndex) {
      return "up"; // Next step - slide up
    } else if (currentIndex < previousIndex) {
      return "down"; // Previous step - slide down
    }
    return "up"; // Default
  }, [currentActiveStep.stepKey, steps]);

  // Update previous step key synchronously before paint
  useLayoutEffect(() => {
    previousStepKeyRef.current = currentActiveStep.stepKey;
  }, [currentActiveStep.stepKey]);

  return (
    <AnimatePresence mode="sync">
      <motion.div
        key={currentActiveStep.stepKey}
        custom={direction}
        variants={slideVariants}
        initial="enter"
        animate="center"
        exit="exit"
        transition={{
          duration: 0.5,
          ease: [0.4, 0, 0.2, 1],
        }}
      >
        {/* Headings */}
        <div className="mx-auto flex flex-col justify-center pt-4 px-4 text-center gap-0.5 text-primary-950 mb-14">
          <div className="text-4xl font-bold ">{currentActiveStep.title}</div>
          <p className="text-2xl">{currentActiveStep.description}</p>
        </div>

        {/* Option cards */}
        <div className="flex flex-wrap gap-4 justify-center pb-8 ">
          {currentActiveStep.options.map((opt) => (
            <Card
              key={opt.optionId}
              title={opt.text}
              subtitle={opt.description}
              imageUrl={opt.imageUrl}
              selected={opt.isSelected}
              canFlip={opt?.isFlippable}
              onClick={() => {
                toggleOption(currentActiveStep.stepKey, opt.optionId);
              }}
            />
          ))}
        </div>
      </motion.div>
    </AnimatePresence>
  );
};

export default StepContent;

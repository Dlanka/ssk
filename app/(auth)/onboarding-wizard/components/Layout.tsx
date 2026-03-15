"use client";

import { Button, Loader, Logo, Stepper } from "@/components/ui";
import React from "react";
import { useOnboardingStore } from "../store/onboarding.store";

type LayoutProps = {
  children: React.ReactNode;
  onBack?: () => void;
  onNext?: () => void;
  isSaving?: boolean;
};

const Layout = ({ children, onBack, onNext, isSaving }: LayoutProps) => {
  const steps = useOnboardingStore((state) => state.steps);
  const currentActiveStep = useOnboardingStore((s) => s.getCurrentActiveStep());
  const getSelectedValues = useOnboardingStore((s) => s.getSelectedValues);
  const canGoBack = useOnboardingStore((s) => s.canGoBack);
  const isLastStep = useOnboardingStore((s) => s.isLastStep);

  return (
    <div className="flex flex-col min-h-screen max-h-screen overflow-hidden relative pt-[72px] bg-neutral-variant-50">
      {isSaving ? <Loader isFullScreen /> : null}

      {/* Header */}
      <div className="flex items-center w-full shadow-sm fixed top-0 left-0 z-9 bg-white">
        <div className="px-4 py-6 w-full max-w-7xl mx-auto ">
          <Logo />
        </div>
      </div>

      <div className="overflow-y-auto flex-1 ">
        <div className="w-full px-4 max-w-7xl mx-auto">
          {/* Steps */}
          <div className="max-w-4xl mx-auto bg-neutral-variant-50 py-6 md:py-14">
            <Stepper
              steps={steps.map((step) => ({
                label: step.stepName ?? "",
                status: step.status || "upcoming",
              }))}
            />
          </div>

          {children}
        </div>
      </div>

      <div className="flex items-center w-full shadow-[-6px_0_10px_-4px_var(--color-neutral-500)] z-9 bg-white ">
        <div className="px-4 py-6 w-full max-w-7xl mx-auto flex justify-between ">
          <div className="w-28">
            {canGoBack() ? (
              <Button
                label="Back"
                leadingIcon="chevron-left"
                shape="rounded"
                size="lg"
                tone="neutral-variant"
                className="w-full"
                onClick={onBack}
              />
            ) : null}
          </div>

          <div className="min-w-28">
            <Button
              label={isLastStep() ? "Start Your Journey" : "Next"}
              trailingIcon="chevron-right"
              shape="rounded"
              size="lg"
              className="w-full"
              onClick={onNext}
              disabled={
                !currentActiveStep ||
                !getSelectedValues(currentActiveStep.stepKey).selectedValues
                  .length ||
                isSaving
              }
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Layout;

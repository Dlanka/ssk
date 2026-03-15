"use client";

import React, { Fragment } from "react";
import {
  verticalStepper,
  type VerticalStepperVariants,
} from "./vertical-stepper.tv";
import { cn } from "tailwind-variants";
import Icon from "@/components/ui/Icon";

/** 0 = inactive, 1 = active, 2 = completed */
export type StepStatusValue = 0 | 1 | 2;

export interface VerticalStepperStep {
  label: string;
  status: StepStatusValue;
  id: number;
}

const STATUS_MAP: Record<StepStatusValue, "inactive" | "active" | "completed"> =
  {
    0: "inactive",
    1: "active",
    2: "completed",
  };

export interface VerticalStepperProps extends VerticalStepperVariants {
  steps: VerticalStepperStep[];
  onStepClick?: (stepId: number) => void;
  className?: string;
}

const VerticalStepper: React.FC<VerticalStepperProps> = ({
  steps,
  onStepClick,
  className,
}) => {
  const slots = verticalStepper();

  return (
    <div
      className={cn(slots.root(), className)}
      role="list"
      aria-label="Progress"
    >
      {steps.map((step, index) => {
        const stepStatus = STATUS_MAP[step.status];
        const isActive = step.status === 1;
        const stepSlots = verticalStepper({ stepStatus });
        const isLast = index === steps.length - 1;
        const lineBelowCompleted = step.status === 2 && !isLast;

        return (
          <Fragment key={step.id}>
            <div
              className={cn(
                slots.stepRow(),
                isActive && slots.stepRowActive(),
                onStepClick && "cursor-pointer"
              )}
              role="listitem"
              aria-current={isActive ? "step" : undefined}
              onClick={() => onStepClick?.(step.id)}
              onKeyDown={(e) => {
                if (onStepClick && (e.key === "Enter" || e.key === " ")) {
                  e.preventDefault();
                  onStepClick(step.id);
                }
              }}
              tabIndex={onStepClick ? 0 : undefined}
            >
              <div className={cn(slots.leftColumn(), "")}>
                <div className={stepSlots.circle()}>
                  {stepStatus === "completed" ? (
                    <Icon name="check" size={"1em"} strokeWidth={2} />
                  ) : (
                    index + 1
                  )}
                </div>
              </div>
              <span className={stepSlots.label()}>{step.label}</span>
            </div>
            {!isLast && (
              <div className={slots.lineRow()}>
                <div className={slots.lineColumn()}>
                  <div
                    className={cn(
                      slots.line(),
                      lineBelowCompleted && slots.lineCompleted()
                    )}
                    aria-hidden
                  />
                </div>
                <div className="flex-1 min-w-0" aria-hidden />
              </div>
            )}
          </Fragment>
        );
      })}
    </div>
  );
};

export default VerticalStepper;

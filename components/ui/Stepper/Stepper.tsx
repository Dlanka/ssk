"use client";

import React from "react";
import StepperItem, { StatusTypes } from "./StepperItem";

interface StepperStep {
  label: string;
  status?: StatusTypes;
}

interface StepperProps {
  steps: StepperStep[];
}

const Stepper: React.FC<StepperProps> = ({ steps }) => {
  return (
    <div className="relative flex justify-center">
      {steps?.map((d: StepperStep, i) => {
        return (
          <StepperItem
            key={i}
            index={i + 1}
            label={d.label}
            status={d.status || "upcoming"}
          />
        );
      })}
    </div>
  );
};

export default Stepper;

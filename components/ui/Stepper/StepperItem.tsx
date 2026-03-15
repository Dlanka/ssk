"use client";

import React from "react";
import { stepItem, type StepVariants } from "./step-item.tv";
import Icon from "../Icon";

interface StepperItemProps
  extends StepVariants,
    React.HTMLAttributes<HTMLDivElement> {
  index: number;
  label: string;
}

export type StatusTypes = StepVariants["status"];

const StepperItem: React.FC<StepperItemProps> = ({
  index,
  label,
  status,
  ...rest
}) => {
  const ui = stepItem({
    status,
  });

  return (
    <div className={ui.root()} role="listitem" {...rest}>
      <div className={ui.circleRoot()}>
        <div className={ui.circle()}>
          {status === "completed" ? <Icon name="check" size={24} /> : index}
        </div>
        <div className={ui.line()}></div>
      </div>
      <div className={ui.itemLabel()}>{label}</div>
    </div>
  );
};

export default StepperItem;

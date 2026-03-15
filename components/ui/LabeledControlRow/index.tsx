"use client";

import React from "react";

export interface LabeledControlRowProps {
  /** Label text shown on the left. */
  label: string;
  /** Show required asterisk after the label. */
  required?: boolean;
  /** Error message shown below the row. */
  errorMessage?: string;
  /** Control (e.g. SwitchController) rendered on the right. */
  children: React.ReactNode;
  className?: string;
}

/**
 * A form row with a label on the left and a control (child) on the right.
 * Use for inline fields like switches, e.g. with SwitchController as child.
 */
export function LabeledControlRow({
  label,
  required,
  errorMessage,
  children,
  className,
}: LabeledControlRowProps) {
  return (
    <div className={className}>
      <div className="flex items-center justify-between gap-4 w-full">
        <label className="block text-primary-950 text-sm font-medium shrink-0">
          {label}
          {required && <span className="text-error-500 ml-0.5">*</span>}
        </label>
        {children}
      </div>
      {errorMessage ? (
        <span className="text-error-500 text-xs mt-1">{errorMessage}</span>
      ) : null}
    </div>
  );
}

export default LabeledControlRow;

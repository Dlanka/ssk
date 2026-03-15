import React from "react";
import { cn } from "tailwind-variants";

type FromGroupProps = {
  label: string;
  required?: boolean;
  children: React.ReactNode;
  errorMessage?: string;
  className?: string;
  labelClassName?: string;
  childrenClassName?: string;
  errorMessageClassName?: string;
};

const FromGroup = ({
  label,
  required,
  children,
  errorMessage,
  className,
  labelClassName,
  childrenClassName,
  errorMessageClassName,
}: FromGroupProps) => {
  return (
    <div className={cn("flex flex-col", className)}>
      <label
        className={cn(
          "block text-primary-950 text-sm font-medium",
          labelClassName
        )}
      >
        {label}
        {required && <span className="text-error-500 ml-0.5">*</span>}
      </label>
      <div className={cn("block w-full mt-2", childrenClassName)}>
        {children}
      </div>
      {errorMessage ? (
        <span
          className={cn("text-error-500 text-xs mt-1", errorMessageClassName)}
        >
          {errorMessage}
        </span>
      ) : null}
    </div>
  );
};

export default FromGroup;

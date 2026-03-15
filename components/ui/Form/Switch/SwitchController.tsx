"use client";

import React from "react";
import { Controller, type FieldValues, useFormContext } from "react-hook-form";

import SwitchView from "./SwitchView";
import type { SwitchControllerProps } from "./types";

const SwitchController = <TFieldValues extends FieldValues = FieldValues>({
  name,
  control,
  rules,
  value,
  defaultValue = false,
  onBlur,
  disabled,
  yesLabel = "Yes",
  noLabel = "No",
  className,
  onValueChange,
}: SwitchControllerProps<TFieldValues>) => {
  const form = useFormContext<TFieldValues>();
  const resolvedControl = control ?? form?.control;
  const [localValue, setLocalValue] = React.useState<boolean>(defaultValue);

  if (resolvedControl) {
    if (!name) {
      throw new Error(
        "SwitchController requires a `name` when used with RHF control."
      );
    }

    return (
      <Controller
        name={name}
        control={resolvedControl}
        rules={rules}
        render={({ field }) => (
          <SwitchView
            value={field.value === true}
            onBlur={field.onBlur}
            disabled={disabled}
            yesLabel={yesLabel}
            noLabel={noLabel}
            className={className}
            onChange={(nextValue) => {
              field.onChange(nextValue);
              onValueChange?.(nextValue);
            }}
          />
        )}
      />
    );
  }

  const currentValue = value ?? localValue;

  return (
    <SwitchView
      value={currentValue}
      onBlur={onBlur}
      disabled={disabled}
      yesLabel={yesLabel}
      noLabel={noLabel}
      className={className}
      onChange={(nextValue) => {
        if (value === undefined) {
          setLocalValue(nextValue);
        }
        onValueChange?.(nextValue);
      }}
    />
  );
};

export default SwitchController;

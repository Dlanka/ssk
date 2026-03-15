"use client";

import React from "react";
import { Controller, useFormContext } from "react-hook-form";
import { FromGroup, SelectField } from "@/components/ui/Form";
import type { AssessmentConfigurationFormData } from "../../schemas/assessment-configuration.schema";
import { COMPLETION_MODE_OPTIONS } from "../../schemas/assessment-configuration.schema";

const COMPLETION_MODE_SELECT_OPTIONS = COMPLETION_MODE_OPTIONS.map(
  (value) => ({ value, label: value })
);

export function CompletionModeField() {
  const { control, formState: { errors } } = useFormContext<AssessmentConfigurationFormData>();

  return (
    <Controller<AssessmentConfigurationFormData, "completionMode">
      name="completionMode"
      control={control}
      render={({ field }) => (
        <FromGroup
          label="Completion Mode"
          errorMessage={errors.completionMode?.message}
        >
          <SelectField
            isMulti
            options={COMPLETION_MODE_SELECT_OPTIONS}
            value={field.value ?? []}
            onChange={field.onChange}
            onBlur={field.onBlur}
            placeholder="Select completion mode"
            aria-invalid={!!errors.completionMode}
          />
        </FromGroup>
      )}
    />
  );
}

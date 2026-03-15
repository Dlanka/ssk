"use client";

import React from "react";
import { Control, Controller, FieldPath, FieldValues } from "react-hook-form";
import { FromGroup, SelectField } from "@/components/ui/Form";
import { QuizSettingsSection } from "./QuizSettingsSection";
import {
  ATTEMPT_LIMIT_OPTIONS,
  COOLDOWN_PERIOD_OPTIONS,
  type QuizSettingsFormData,
} from "../quiz-settings.schema";

interface AttemptRetrySectionProps<
  T extends FieldValues = QuizSettingsFormData
> {
  control: Control<T>;
  attemptLimitName: FieldPath<T>;
  cooldownPeriodName: FieldPath<T>;
  attemptLimitError?: string;
  cooldownPeriodError?: string;
}

export function AttemptRetrySection<
  T extends FieldValues = QuizSettingsFormData
>({
  control,
  attemptLimitName,
  cooldownPeriodName,
  attemptLimitError,
  cooldownPeriodError,
}: AttemptRetrySectionProps<T>) {
  return (
    <QuizSettingsSection title="Attempt & Retry Rules" icon="refresh-cw">
      <div className="grid grid-cols-2 gap-4">
        <Controller
          name={attemptLimitName}
          control={control}
          render={({ field }) => (
            <FromGroup
              label="Attempt Limit"
              required
              errorMessage={attemptLimitError}
            >
              <SelectField
                options={[...ATTEMPT_LIMIT_OPTIONS]}
                placeholder="Select limit"
                value={field.value}
                onChange={field.onChange}
                onBlur={field.onBlur}
                name={field.name}
                ref={field.ref}
              />
            </FromGroup>
          )}
        />
        <Controller
          name={cooldownPeriodName}
          control={control}
          render={({ field }) => (
            <FromGroup
              label="Cooldown Period"
              errorMessage={cooldownPeriodError}
            >
              <SelectField
                options={[...COOLDOWN_PERIOD_OPTIONS]}
                placeholder="Select period"
                value={field.value}
                onChange={field.onChange}
                onBlur={field.onBlur}
                name={field.name}
                ref={field.ref}
              />
            </FromGroup>
          )}
        />
      </div>
    </QuizSettingsSection>
  );
}

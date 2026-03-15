"use client";

import React from "react";
import { Control, Controller, FieldPath, FieldValues } from "react-hook-form";
import { FromGroup, TextAreaField } from "@/components/ui/Form";
import { QuizSettingsSection } from "./QuizSettingsSection";
import type { QuizSettingsFormData } from "../quiz-settings.schema";

interface InstructionsSectionProps<
  T extends FieldValues = QuizSettingsFormData
> {
  control: Control<T>;
  name: FieldPath<T>;
  errorMessage?: string;
}

export function InstructionsSection<
  T extends FieldValues = QuizSettingsFormData
>({ control, name, errorMessage }: InstructionsSectionProps<T>) {
  return (
    <QuizSettingsSection title="Instructions" icon="flag">
      <Controller
        name={name}
        control={control}
        render={({ field }) => (
          <FromGroup label="Instructions" errorMessage={errorMessage}>
            <TextAreaField
              placeholder="Enter Instructions"
              rows={3}
              className="min-h-[72px] resize-y"
              {...field}
            />
          </FromGroup>
        )}
      />
    </QuizSettingsSection>
  );
}

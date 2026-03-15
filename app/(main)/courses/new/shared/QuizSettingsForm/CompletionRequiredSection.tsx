"use client";

import { Control, FieldPath, FieldValues } from "react-hook-form";
import SwitchController from "@/components/ui/Form/Switch";
import { LabeledControlRow } from "@/components/ui";
import type { QuizSettingsFormData } from "../quiz-settings.schema";

interface CompletionRequiredSectionProps<
  T extends FieldValues = QuizSettingsFormData
> {
  control: Control<T>;
  name: FieldPath<T>;
  errorMessage?: string;
}

export function CompletionRequiredSection<
  T extends FieldValues = QuizSettingsFormData
>({ control, name, errorMessage }: CompletionRequiredSectionProps<T>) {
  return (
    <LabeledControlRow label="Completion Required" errorMessage={errorMessage}>
      <SwitchController
        name={name}
        control={control}
        yesLabel="Yes"
        noLabel="No"
      />
    </LabeledControlRow>
  );
}

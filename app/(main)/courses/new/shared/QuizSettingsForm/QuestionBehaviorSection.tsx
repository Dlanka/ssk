"use client";

import React from "react";
import { Control, FieldPath, FieldValues } from "react-hook-form";
import SwitchController from "@/components/ui/Form/Switch";
import { QuizSettingsSection } from "./QuizSettingsSection";
import type { QuizSettingsFormData } from "../quiz-settings.schema";
import { LabeledControlRow } from "@/components/ui";

interface QuestionBehaviorSectionProps<
  T extends FieldValues = QuizSettingsFormData
> {
  control: Control<T>;
  randomiseQuestionsName: FieldPath<T>;
  randomiseOptionsName: FieldPath<T>;
}

export function QuestionBehaviorSection<
  T extends FieldValues = QuizSettingsFormData
>({
  control,
  randomiseQuestionsName,
  randomiseOptionsName,
}: QuestionBehaviorSectionProps<T>) {
  return (
    <QuizSettingsSection title="Question Behavior" icon="help-circle">
      <LabeledControlRow label="Randomise Questions">
        <SwitchController
          name={randomiseQuestionsName}
          control={control}
          yesLabel="Yes"
          noLabel="No"
        />
      </LabeledControlRow>
      <LabeledControlRow label="Randomise Options">
        <SwitchController
          name={randomiseOptionsName}
          control={control}
          yesLabel="Yes"
          noLabel="No"
        />
      </LabeledControlRow>
    </QuizSettingsSection>
  );
}

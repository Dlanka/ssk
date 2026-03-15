"use client";

import React from "react";
import { Control, FieldPath, FieldValues } from "react-hook-form";
import { CompletionRequiredSection } from "./CompletionRequiredSection";
import { InstructionsSection } from "./InstructionsSection";
import { AttemptRetrySection } from "./AttemptRetrySection";
import { QuestionBehaviorSection } from "./QuestionBehaviorSection";
import { CompletionRulesSection } from "./CompletionRulesSection";
import type { QuizSettingsFormData } from "../quiz-settings.schema";

export interface QuizSettingsFormProps<
  T extends FieldValues = QuizSettingsFormData
> {
  /** Control from react-hook-form (form that contains nested settings, e.g. CreateQuizFormData) */
  control: Control<T>;
  /** Name prefix for nested form (e.g. "settings" gives settings.instructions, settings.attemptLimit, ...) */
  namePrefix?: string;
  /** If provided, field names are namePrefix.instructions, namePrefix.attemptLimit, etc. */
  errors?: Partial<Record<keyof QuizSettingsFormData, { message?: string }>>;
  /** When true, shows the "Completion Required" toggle (e.g. only on Assessment Configuration page). */
  showCompletionRequired?: boolean;
}

export function QuizSettingsForm<T extends FieldValues = QuizSettingsFormData>({
  control,
  namePrefix = "",
  errors = {},
  showCompletionRequired = false,
}: QuizSettingsFormProps<T>) {
  const p = namePrefix ? `${namePrefix}.` : "";
  const completionRequiredName = (p + "completionRequired") as FieldPath<T>;
  const instructionsName = (p + "instructions") as FieldPath<T>;
  const attemptLimitName = (p + "attemptLimit") as FieldPath<T>;
  const cooldownPeriodName = (p + "cooldownPeriod") as FieldPath<T>;
  const randomiseQuestionsName = (p + "randomiseQuestions") as FieldPath<T>;
  const randomiseOptionsName = (p + "randomiseOptions") as FieldPath<T>;
  const passingScoreRequiredName = (p + "passingScoreRequired") as FieldPath<T>;
  const passingScorePercentName = (p + "passingScorePercent") as FieldPath<T>;

  return (
    <div className="flex flex-col gap-4 w-full">
      {showCompletionRequired && (
        <CompletionRequiredSection
          control={control}
          name={completionRequiredName}
          errorMessage={errors.completionRequired?.message}
        />
      )}
      <InstructionsSection
        control={control}
        name={instructionsName}
        errorMessage={errors.instructions?.message}
      />

      <AttemptRetrySection
        control={control}
        attemptLimitName={attemptLimitName}
        cooldownPeriodName={cooldownPeriodName}
        attemptLimitError={errors.attemptLimit?.message}
        cooldownPeriodError={errors.cooldownPeriod?.message}
      />

      <QuestionBehaviorSection
        control={control}
        randomiseQuestionsName={randomiseQuestionsName}
        randomiseOptionsName={randomiseOptionsName}
      />

      <CompletionRulesSection
        control={control}
        passingScoreRequiredName={passingScoreRequiredName}
        passingScorePercentName={passingScorePercentName}
        passingScoreError={errors.passingScorePercent?.message}
      />
    </div>
  );
}

export { QuizSettingsSection } from "./QuizSettingsSection";
export { CompletionRequiredSection } from "./CompletionRequiredSection";
export { InstructionsSection } from "./InstructionsSection";
export { AttemptRetrySection } from "./AttemptRetrySection";
export { QuestionBehaviorSection } from "./QuestionBehaviorSection";
export { CompletionRulesSection } from "./CompletionRulesSection";

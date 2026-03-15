"use client";

import { Control, Controller, FieldPath, FieldValues } from "react-hook-form";
import { FromGroup, InputField } from "@/components/ui/Form";
import SwitchController from "@/components/ui/Form/Switch";
import { QuizSettingsSection } from "./QuizSettingsSection";
import type { QuizSettingsFormData } from "../quiz-settings.schema";
import { LabeledControlRow } from "@/components/ui";

interface CompletionRulesSectionProps<
  T extends FieldValues = QuizSettingsFormData
> {
  control: Control<T>;
  passingScoreRequiredName: FieldPath<T>;
  passingScorePercentName: FieldPath<T>;
  passingScoreError?: string;
}

export function CompletionRulesSection<
  T extends FieldValues = QuizSettingsFormData
>({
  control,
  passingScoreRequiredName,
  passingScorePercentName,
  passingScoreError,
}: CompletionRulesSectionProps<T>) {
  return (
    <QuizSettingsSection
      title="Completion Rules"
      icon="square-check"
      contentClassName="border-b-0"
    >
      <LabeledControlRow label="Passing Score Required">
        <SwitchController
          name={passingScoreRequiredName}
          control={control}
          yesLabel="Yes"
          noLabel="No"
        />
      </LabeledControlRow>
      <Controller
        name={passingScoreRequiredName}
        control={control}
        render={({ field: { value: passingScoreRequired } }) =>
          passingScoreRequired ? (
            <Controller
              name={passingScorePercentName}
              control={control}
              render={({ field }) => {
                const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
                  const raw = e.target.value;
                  if (raw === "") {
                    field.onChange("");
                    return;
                  }
                  const num = Number(raw);
                  if (Number.isNaN(num)) return;
                  const clamped = Math.min(100, Math.max(0, num));
                  field.onChange(String(clamped));
                };
                return (
                  <FromGroup label="" errorMessage={passingScoreError}>
                    <InputField
                      type="number"
                      min={0}
                      max={100}
                      inputMode="numeric"
                      placeholder="Enter passing score (%)"
                      {...field}
                      onChange={handleChange}
                    />
                  </FromGroup>
                );
              }}
            />
          ) : (
            <></>
          )
        }
      />
    </QuizSettingsSection>
  );
}

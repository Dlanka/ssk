"use client";

import React from "react";
import { Controller, type Control, type FieldValues } from "react-hook-form";
import { FromGroup, InputField, SelectField } from "@/components/ui/Form";
import { Button } from "@/components/ui";
import { QuestionOptionRow } from "./QuestionOptionRow";
import {
  QUESTION_TYPE_OPTIONS,
  type QuestionTypeValue,
  type QuizQuestionItem,
} from "../../../../../schemas/create-quiz.schema";
import type { QuizModalType } from "@/stores/create-quiz-modal.store";

interface QuestionEditorProps {
  question: QuizQuestionItem;
  questionIndex: number;
  control: Control<FieldValues>;
  errors: Record<string, { message?: string } | undefined>;
  quizType: QuizModalType;
  onOptionTextChange: (optionId: string, value: string) => void;
  onOptionMarkCorrect: (optionId: string) => void;
  onOptionRemove: (optionId: string) => void;
  onOptionImageChange?: (optionId: string, imageUrl: string) => void;
  onAddOption: () => void;
  onQuestionTypeChange?: (
    questionIndex: number,
    newType?: QuestionTypeValue
  ) => void;
  namePrefix: string;
}

export function QuestionEditor({
  question,
  questionIndex,
  control,
  errors,
  quizType,
  onOptionTextChange,
  onOptionMarkCorrect,
  onOptionRemove,
  onOptionImageChange,
  onAddOption,
  onQuestionTypeChange,
  namePrefix,
}: QuestionEditorProps) {
  const hasExplanation = quizType === "ModuleQuiz";

  return (
    <div className="flex flex-col gap-4 p-4 bg-slate-50 rounded-b border border-t-0 border-primary-200">
      <div className="flex gap-4 flex-wrap">
        <div className="flex-1 min-w-[200px]">
          <Controller
            name={`${namePrefix}.title` as const}
            control={control}
            render={({ field }) => (
              <FromGroup
                label="Question Title"
                required
                errorMessage={errors?.title?.message}
              >
                <InputField
                  type="text"
                  placeholder="e.g. What rhymes with 'Tree'?"
                  {...field}
                />
              </FromGroup>
            )}
          />
        </div>
        <div className="w-[258px] shrink-0">
          <Controller
            name={`${namePrefix}.type` as const}
            control={control}
            render={({ field }) => (
              <FromGroup
                label="Question type"
                required
                errorMessage={errors?.type?.message}
              >
                <SelectField
                  options={[...QUESTION_TYPE_OPTIONS]}
                  value={field.value}
                  onChange={(e) => {
                    onQuestionTypeChange?.(questionIndex);
                    field.onChange(e);
                  }}
                  onBlur={field.onBlur}
                  name={field.name}
                  ref={field.ref}
                />
              </FromGroup>
            )}
          />
        </div>
      </div>

      <div className="flex flex-col gap-2">
        {question.options.map((option) => (
          <React.Fragment key={option.id}>
            <QuestionOptionRow
              option={option}
              questionType={question.type}
              isCorrect={option.isCorrect}
              onTextChange={(value) => onOptionTextChange(option.id, value)}
              onMarkCorrect={() => onOptionMarkCorrect(option.id)}
              onRemove={() => onOptionRemove(option.id)}
              onImageChange={
                onOptionImageChange
                  ? (imageUrl) => onOptionImageChange(option.id, imageUrl)
                  : undefined
              }
            />
            {hasExplanation && option.isCorrect && (
              <div className="flex flex-col gap-1.5 pl-8">
                <Controller
                  name={`${namePrefix}.explanation` as const}
                  control={control}
                  render={({ field }) => (
                    <>
                      <FromGroup label="Explanation (optional)">
                        <InputField
                          type="text"
                          placeholder="What is the correct answer?"
                          {...field}
                        />
                      </FromGroup>
                    </>
                  )}
                />
              </div>
            )}
          </React.Fragment>
        ))}
        {question.type !== "true-false" && (
          <div className="mt-2">
            <Button
              type="button"
              variant="outlined"
              shape="rounded"
              tone="neutral-variant"
              size="sm"
              label="Add Option"
              leadingIcon="plus"
              className="w-full h-7 text-xs"
              onClick={onAddOption}
            />
          </div>
        )}
      </div>
    </div>
  );
}

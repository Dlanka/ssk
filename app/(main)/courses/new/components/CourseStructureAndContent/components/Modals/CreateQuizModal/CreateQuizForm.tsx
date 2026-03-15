"use client";

import React, { useState, useCallback } from "react";
import { useFieldArray, useFormContext, type Control, type FieldValues } from "react-hook-form";
import { Button } from "@/components/ui";
import { QuestionItemHeader } from "./QuestionItemHeader";
import { QuestionEditor } from "./QuestionEditor";
import {
  createNewQuizQuestion,
  type CreateQuizFormData,
  type QuizQuestionItem,
  type QuestionTypeValue,
} from "../../../../../schemas/create-quiz.schema";
import type { QuizModalType } from "@/stores/create-quiz-modal.store";

function generateId(): string {
  return `q-${Date.now()}-${Math.random().toString(36).slice(2, 9)}`;
}

interface CreateQuizFormProps {
  formId: string;
  quizType: QuizModalType;
  onSubmit: (data: CreateQuizFormData) => void;
}

export function CreateQuizForm({
  formId,
  quizType,
  onSubmit,
}: CreateQuizFormProps) {
  const [expandedIndex, setExpandedIndex] = useState<number | null>(null);

  const {
    control,
    handleSubmit,
    watch,
    setValue,
    formState: { errors },
  } = useFormContext<CreateQuizFormData>();

  const { fields, append, remove } = useFieldArray({
    control,
    name: "questions",
  });

  const questions = watch("questions");

  const handleAddQuestion = useCallback(() => {
    const id = generateId();
    append(createNewQuizQuestion(id));
    setExpandedIndex(fields.length);
  }, [append, fields.length]);

  const handleOptionTextChange = useCallback(
    (questionIndex: number, optionId: string, value: string) => {
      const opts = questions[questionIndex]?.options ?? [];
      const next = opts.map((o) =>
        o.id === optionId ? { ...o, text: value } : o
      );
      setValue(`questions.${questionIndex}.options`, next);
    },
    [questions, setValue]
  );

  const handleQuestionTypeChange = useCallback(
    (questionIndex: number, newType?: QuestionTypeValue) => {
      const opts = questions[questionIndex]?.options ?? [];
      const trimmed = newType === "true-false" ? opts.slice(0, 2) : opts;
      const next = trimmed.map((o) => ({ ...o, isCorrect: false }));
      setValue(`questions.${questionIndex}.options`, next);
    },
    [questions, setValue]
  );

  const handleOptionMarkCorrect = useCallback(
    (questionIndex: number, optionId: string) => {
      const question = questions[questionIndex];
      const opts = question?.options ?? [];
      const isMultiSelect =
        question?.type === "multi-select" ||
        question?.type === "image-multi-select";

      if (isMultiSelect) {
        const next = opts.map((o) =>
          o.id === optionId ? { ...o, isCorrect: !o.isCorrect } : o
        );
        const correctCount = next.filter((o) => o.isCorrect).length;
        if (correctCount >= 1) {
          setValue(`questions.${questionIndex}.options`, next);
        }
      } else {
        const next = opts.map((o) => ({
          ...o,
          isCorrect: o.id === optionId,
        }));
        setValue(`questions.${questionIndex}.options`, next);
      }
    },
    [questions, setValue]
  );

  const handleOptionRemove = useCallback(
    (questionIndex: number, optionId: string) => {
      const opts = questions[questionIndex]?.options ?? [];
      if (opts.length <= 2) return;
      const next = opts.filter((o) => o.id !== optionId);
      setValue(`questions.${questionIndex}.options`, next);
    },
    [questions, setValue]
  );

  const handleOptionImageChange = useCallback(
    (questionIndex: number, optionId: string, imageUrl: string) => {
      const opts = questions[questionIndex]?.options ?? [];
      const next = opts.map((o) =>
        o.id === optionId ? { ...o, imageUrl } : o
      );
      setValue(`questions.${questionIndex}.options`, next);
    },
    [questions, setValue]
  );

  const handleAddOption = useCallback(
    (questionIndex: number) => {
      const question = questions[questionIndex];
      const opts = question?.options ?? [];
      if (question?.type === "true-false" && opts.length >= 2) return;
      const id = `opt-${generateId()}`;
      setValue(`questions.${questionIndex}.options`, [
        ...opts,
        { id, text: "", isCorrect: false },
      ]);
    },
    [questions, setValue]
  );

  return (
    <form
      id={formId}
      onSubmit={handleSubmit(onSubmit)}
      className="flex flex-col gap-4 flex-1 overflow-hidden min-h-0 pb-2"
    >
      <div className="flex flex-col gap-2 flex-1 overflow-auto min-h-0">
        {fields.map((field, index) => {
          const q = questions[index] as QuizQuestionItem | undefined;
          if (!q) return null;
          const isExpanded = expandedIndex === index;

          return (
            <div key={field.id} className="flex flex-col">
              <QuestionItemHeader
                index={index + 1}
                title={q.title}
                type={q.type as QuestionTypeValue}
                isExpanded={isExpanded}
                onToggle={() => setExpandedIndex(isExpanded ? null : index)}
                onRemove={() => {
                  remove(index);
                  if (expandedIndex === index) setExpandedIndex(null);
                  else if (expandedIndex != null && expandedIndex > index)
                    setExpandedIndex(expandedIndex - 1);
                }}
              />
              {isExpanded && (
                <QuestionEditor
                  question={q}
                  questionIndex={index}
                  control={control as unknown as Control<FieldValues>}
                  errors={
                    (errors.questions?.[index] as Record<
                      string,
                      { message?: string }
                    >) ?? {}
                  }
                  quizType={quizType}
                  onOptionTextChange={(optionId, value) =>
                    handleOptionTextChange(index, optionId, value)
                  }
                  onOptionMarkCorrect={(optionId) =>
                    handleOptionMarkCorrect(index, optionId)
                  }
                  onOptionRemove={(optionId) =>
                    handleOptionRemove(index, optionId)
                  }
                  onOptionImageChange={(optionId, imageUrl) =>
                    handleOptionImageChange(index, optionId, imageUrl)
                  }
                  onAddOption={() => handleAddOption(index)}
                  onQuestionTypeChange={handleQuestionTypeChange}
                  namePrefix={`questions.${index}`}
                />
              )}
            </div>
          );
        })}

        <div className="">
          <Button
            type="button"
            variant="outlined"
            shape="rounded"
            tone="neutral-variant"
            size="md"
            label="Add Question"
            leadingIcon="plus"
            className="w-full"
            onClick={handleAddQuestion}
          />
        </div>
      </div>
    </form>
  );
}

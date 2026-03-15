"use client";

import React from "react";
import Icon from "@/components/ui/Icon";
import { FileUpload, InputField } from "@/components/ui/Form";
import { cn } from "tailwind-variants";
import type {
  QuizOptionItem,
  QuestionTypeValue,
} from "../../../../../schemas/create-quiz.schema";

const MULTI_SELECT_TYPES: QuestionTypeValue[] = [
  "multi-select",
  "image-multi-select",
];

const IMAGE_QUESTION_TYPES: QuestionTypeValue[] = [
  "image-mcq",
  "image-multi-select",
];

interface QuestionOptionRowProps {
  option: QuizOptionItem;
  questionType: QuestionTypeValue;
  isCorrect: boolean;
  onTextChange: (value: string) => void;
  onMarkCorrect: () => void;
  onRemove: () => void;
  /** For Image MCQ / Image Mult-select: called when user uploads an image (base64 data URL) */
  onImageChange?: (imageUrl: string) => void;
}

export function QuestionOptionRow({
  option,
  questionType,
  isCorrect,
  onTextChange,
  onMarkCorrect,
  onRemove,
  onImageChange,
}: QuestionOptionRowProps) {
  const isMultiSelect = MULTI_SELECT_TYPES.includes(questionType);
  const isImageType = IMAGE_QUESTION_TYPES.includes(questionType);

  return (
    <div className="flex flex-col gap-2 w-full">
      <div className="flex items-center justify-between gap-4 w-full">
        <div className="flex items-center gap-4 flex-1 min-w-0">
          <div
            className={cn(
              "w-4 h-4 border shrink-0",
              isMultiSelect ? "rounded" : "rounded-full",
              isCorrect
                ? "border-success-600 bg-success-50"
                : "border-neutral-400 bg-white"
            )}
            aria-hidden
          />

          <div className="flex-1 min-w-0 w-[258px] max-w-full ">
            {isImageType ? (
              <FileUpload
                accept="image/svg+xml,image/png,image/jpeg,image/jpg,image/gif"
                formatHint="SVG, PNG, JPG, GIF"
                dimensionHint="(800px x 800px)"
                aria-label="Upload option image"
                onFiles={(files) => {
                  const first = files[0];
                  if (first?.base64) onImageChange?.(first.base64);
                }}
                className={cn(
                  "w-full",
                  isCorrect &&
                    "ring-2 ring-success-500 ring-offset-1 rounded-lg"
                )}
              />
            ) : (
              <InputField
                type="text"
                placeholder="Placeholder"
                value={option.text}
                onChange={(e) => onTextChange(e.target.value)}
                className={cn(
                  isCorrect && "border-success-500 focus:border-success-500"
                )}
              />
            )}
          </div>
        </div>

        <div className="flex items-center gap-4 shrink-0">
          <button
            type="button"
            onClick={onMarkCorrect}
            className={cn(
              "flex items-center gap-2.5 text-sm",
              isCorrect ? "text-success-600" : "text-neutral-400"
            )}
          >
            <Icon
              name="circle-check"
              size={24}
              className={isCorrect ? "text-success-600" : "text-neutral-400"}
            />
            <span>Mark as Correct</span>
          </button>

          <button
            type="button"
            onClick={onRemove}
            aria-label="Remove option"
            className="flex items-center justify-center w-4 h-4 rounded text-primary-950 hover:bg-neutral-200"
          >
            <Icon name="x" size={16} />
          </button>
        </div>
      </div>
    </div>
  );
}

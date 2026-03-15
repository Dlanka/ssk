"use client";

import React, { useState } from "react";
import { Control, useFormContext } from "react-hook-form";
import Icon from "@/components/ui/Icon";
import { QuizSettingsForm } from "../../shared/QuizSettingsForm";
import type { AssessmentConfigurationFormData } from "../../schemas/assessment-configuration.schema";
import type { QuizSettingsFormData } from "../../shared/quiz-settings.schema";
import { cn } from "tailwind-variants";

interface AssessmentTypeAccordionProps {
  id: string;
  label: string;
  namePrefix: "moduleQuizSettings" | "courseQuizSettings";
  enabledField: "moduleQuizEnabled" | "courseQuizEnabled";
  showCompletionRequired: boolean;
  control: Control<AssessmentConfigurationFormData>;
  errors?: Partial<Record<keyof QuizSettingsFormData, { message?: string }>>;
}

export function AssessmentTypeAccordion({
  id,
  label,
  namePrefix,
  enabledField,
  showCompletionRequired,
  control,
  errors = {},
}: AssessmentTypeAccordionProps) {
  const { setValue, watch } = useFormContext<AssessmentConfigurationFormData>();
  const enabled = watch(enabledField);
  const [expanded, setExpanded] = useState(id === "course-quiz");

  const toggleEnabled = () => {
    setValue(enabledField, !enabled, { shouldDirty: true });
  };

  const toggleExpanded = () => {
    setExpanded((prev) => !prev);
  };

  return (
    <div className="border border-primary-200 rounded-lg shadow-[0px_1px_0px_0px_rgba(0,0,0,0.05)] overflow-hidden flex flex-col w-full">
      <div
        className={cn(
          "flex flex-col h-16 items-stretch shrink-0 w-full",
          expanded && "rounded-t-lg"
        )}
      >
        <div
          role="button"
          tabIndex={0}
          onClick={toggleExpanded}
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === " ") {
              e.preventDefault();
              toggleExpanded();
            }
          }}
          aria-expanded={expanded}
          aria-label={expanded ? "Collapse" : "Expand"}
          className={cn(
            "flex flex-1 items-center justify-between min-h-0 overflow-hidden px-4 py-4 w-full bg-primary-50 cursor-pointer text-left",
            expanded && "rounded-t-lg"
          )}
        >
          <div className="flex flex-1 items-start min-h-0 min-w-0 px-0">
            <div className="flex gap-2 items-center shrink-0">
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  toggleEnabled();
                }}
                aria-label={enabled ? "Uncheck" : "Check"}
                className={cn(
                  "flex flex-col items-center justify-center overflow-hidden p-0.5 rounded size-4 shrink-0 border border-solid cursor-pointer",
                  enabled
                    ? "bg-neutral-variant-400 border-transparent"
                    : "border-[#95ABB2] bg-transparent"
                )}
              >
                {enabled && (
                  <Icon
                    name="check"
                    size={12}
                    className="text-white shrink-0"
                  />
                )}
              </button>
              <span className="flex gap-2 items-center px-2 shrink-0 pointer-events-none">
                <span
                  className={cn(
                    "shrink-0 size-4 block transition-transform",
                    expanded && "rotate-180"
                  )}
                >
                  <Icon name="chevron-down" size={16} className="text-black" />
                </span>
                <span className="text-sm font-semibold leading-5 text-gray-900 tracking-normal whitespace-nowrap">
                  {label}
                </span>
              </span>
            </div>
          </div>
        </div>
      </div>
      {expanded && (
        <div className="flex flex-col gap-4 items-start w-full bg-white px-6 pb-6 pt-4">
          <QuizSettingsForm<AssessmentConfigurationFormData>
            control={control}
            namePrefix={namePrefix}
            errors={errors}
            showCompletionRequired={showCompletionRequired}
          />
        </div>
      )}
    </div>
  );
}

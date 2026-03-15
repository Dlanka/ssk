"use client";

import { Controller } from "react-hook-form";
import { RichTextEditor } from "@/components/ui/Form";
import type { CreateLessonFormData } from "../../../../../schemas/create-lesson.schema";

export interface TextLessonPanelProps {
  control: import("react-hook-form").Control<CreateLessonFormData>;
  errors: import("react-hook-form").FieldErrors<CreateLessonFormData>;
}

export function TextLessonPanel({ control, errors }: TextLessonPanelProps) {
  return (
    <div className="flex flex-col gap-1 flex-1 min-h-0">
      <p className="text-sm font-semibold text-primary-950">
        Text Lesson <span className="text-error-500">*</span>
      </p>
      <Controller
        name="textContent"
        control={control}
        render={({ field }) => (
          <RichTextEditor
            value={field.value ?? ""}
            onChange={field.onChange}
            placeholder="Write the lesson content…"
            minHeight={280}
            className="flex-1 min-h-[280px] rounded border border-neutral-variant-200 bg-white overflow-hidden"
          />
        )}
      />
      {errors.textContent?.message && (
        <span className="text-error-500 text-xs">
          {errors.textContent.message}
        </span>
      )}
    </div>
  );
}

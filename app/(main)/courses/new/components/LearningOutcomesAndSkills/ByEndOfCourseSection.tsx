"use client";

import { FromGroup, RichTextEditor } from "@/components/ui/Form";
import { SectionWithHeader } from "@/components/ui";
import { Controller, useFormContext } from "react-hook-form";
import type { LearningOutcomesFormData } from "../../schemas/learning-outcomes.schema";

export function ByEndOfCourseSection() {
  const {
    control,
    formState: { errors },
  } = useFormContext<LearningOutcomesFormData>();

  return (
    <SectionWithHeader
      iconName="clipboard-check"
      title="By the end of the course, you'll be able to gain"
    >
      <FromGroup
        label="What Student will gain"
        required
        errorMessage={errors.whatStudentWillGain?.message}
      >
        <Controller
          name="whatStudentWillGain"
          control={control}
          render={({ field }) => (
            <RichTextEditor
              value={field.value}
              onChange={field.onChange}
              placeholder="Write what students will gain by the end…"
              minHeight={200}
            />
          )}
        />
      </FromGroup>
    </SectionWithHeader>
  );
}

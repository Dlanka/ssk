"use client";

import { FromGroup, RichTextEditor } from "@/components/ui/Form";
import { SectionWithHeader } from "@/components/ui";
import { Controller, useFormContext } from "react-hook-form";
import type { LearningOutcomesFormData } from "../../schemas/learning-outcomes.schema";

export function WhatYoullLearnSection() {
  const {
    control,
    formState: { errors },
  } = useFormContext<LearningOutcomesFormData>();

  return (
    <SectionWithHeader
      iconName="graduation-cap"
      title="What You'll Learn Section"
    >
      <FromGroup
        label="What You'll Learn"
        required
        errorMessage={errors.whatYoullLearn?.message}
      >
        <Controller
          name="whatYoullLearn"
          control={control}
          render={({ field }) => (
            <RichTextEditor
              value={field.value}
              onChange={field.onChange}
              placeholder="Write what students will learn…"
              minHeight={200}
            />
          )}
        />
      </FromGroup>
    </SectionWithHeader>
  );
}

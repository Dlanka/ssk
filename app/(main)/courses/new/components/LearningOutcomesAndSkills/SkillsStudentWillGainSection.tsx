"use client";

import { CreatableMultiSelect, FromGroup } from "@/components/ui/Form";
import { SectionWithHeader } from "@/components/ui";
import { Controller, useFormContext } from "react-hook-form";
import type { LearningOutcomesFormData } from "../../schemas/learning-outcomes.schema";

export function SkillsStudentWillGainSection() {
  const {
    control,
    formState: { errors },
  } = useFormContext<LearningOutcomesFormData>();

  return (
    <SectionWithHeader
      iconName="sparkle"
      title="Skills Student will gain"
    >
      <FromGroup
        label="Skill name"
        required
        errorMessage={errors.skillsStudentWillGain?.message}
      >
        <Controller
          name="skillsStudentWillGain"
          control={control}
          render={({ field }) => (
            <CreatableMultiSelect
              value={field.value}
              onChange={field.onChange}
              onBlur={field.onBlur}
              placeholder="Type a skill and press Enter"
              aria-invalid={!!errors.skillsStudentWillGain}
              aria-label="Skill name"
              options={[]}
              createOptionPosition="first"
            />
          )}
        />
      </FromGroup>
    </SectionWithHeader>
  );
}

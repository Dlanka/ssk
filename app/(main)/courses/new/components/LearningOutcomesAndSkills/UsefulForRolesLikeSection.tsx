"use client";

import { CreatableMultiSelect, FromGroup } from "@/components/ui/Form";
import { SectionWithHeader } from "@/components/ui";
import { Controller, useFormContext } from "react-hook-form";
import type { LearningOutcomesFormData } from "../../schemas/learning-outcomes.schema";

export function UsefulForRolesLikeSection() {
  const {
    control,
    formState: { errors },
  } = useFormContext<LearningOutcomesFormData>();

  return (
    <SectionWithHeader
      iconName="users"
      title="Useful for roles like"
    >
      <FromGroup
        label="Role name"
        required
        errorMessage={errors.usefulForRoles?.message}
      >
        <Controller
          name="usefulForRoles"
          control={control}
          render={({ field }) => (
            <CreatableMultiSelect
              value={field.value}
              onChange={field.onChange}
              onBlur={field.onBlur}
              placeholder="Type a role and press Enter"
              aria-invalid={!!errors.usefulForRoles}
              aria-label="Role name"
              options={[]}
              createOptionPosition="first"
            />
          )}
        />
      </FromGroup>
    </SectionWithHeader>
  );
}

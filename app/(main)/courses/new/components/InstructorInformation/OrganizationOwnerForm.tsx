"use client";

import React from "react";
import {
  FromGroup,
  InputField,
  TextAreaField,
  FileUpload,
} from "@/components/ui/Form";
import { useFormContext } from "react-hook-form";
import type { InstructorInformationFormData } from "../../schemas/instructor-information.schema";

const LOGO_ACCEPT = "image/svg+xml,image/png,image/jpeg,image/jpg,image/gif";
const LOGO_FORMAT_HINT = "SVG, PNG, JPG, GIF";
const LOGO_DIMENSION_HINT = "(800px x 800px)";

export function OrganizationOwnerForm() {
  const {
    register,
    formState: { errors },
    setValue,
  } = useFormContext<InstructorInformationFormData>();

  const handleLogoFiles = React.useCallback(
    (files: { file: File; base64: string }[]) => {
      setValue("organizationOwnerLogo", files, { shouldDirty: true });
    },
    [setValue]
  );

  return (
    <div className="flex flex-1 flex-col gap-5">
      <div className="flex flex-1 flex-col gap-5">
        <FromGroup
          label="Organization Owner Name"
          errorMessage={errors.organizationOwnerName?.message}
        >
          <InputField
            placeholder="Enter organization owner name"
            {...register("organizationOwnerName")}
            aria-invalid={!!errors.organizationOwnerName}
            className="h-9"
          />
        </FromGroup>

        <FromGroup
          label="Organization Owner Description"
          errorMessage={errors.organizationOwnerDescription?.message}
        >
          <TextAreaField
            placeholder="Enter organization owner description"
            {...register("organizationOwnerDescription")}
            aria-invalid={!!errors.organizationOwnerDescription}
            className="min-h-[122px]"
          />
        </FromGroup>

        <FromGroup label=" Organization Owner Logo">
          <FileUpload
            accept={LOGO_ACCEPT}
            formatHint={LOGO_FORMAT_HINT}
            dimensionHint={LOGO_DIMENSION_HINT}
            onFiles={handleLogoFiles}
            aria-label="Upload organization owner logo"
            className="min-h-[120px]"
          />
        </FromGroup>
      </div>
    </div>
  );
}

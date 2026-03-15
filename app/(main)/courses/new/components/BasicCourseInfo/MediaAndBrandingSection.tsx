"use client";

import {
  FileUpload,
  FromGroup,
  InputField,
  type FileWithBase64,
} from "@/components/ui/Form";
import { SectionWithHeader } from "@/components/ui";
import { Controller, useFormContext } from "react-hook-form";
import type { BasicCourseInfoFormData } from "../../schemas/basic-course-info.schema";

export function MediaAndBrandingSection() {
  const {
    register,
    control,
    formState: { errors },
  } = useFormContext<BasicCourseInfoFormData>();

  return (
    <SectionWithHeader iconName="image" title="Media & Branding">
      <div className="flex flex-col gap-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <FromGroup
            label="Course Image"
            required
            errorMessage={errors.courseImage?.message as string | undefined}
          >
            <Controller
              name="courseImage"
              control={control}
              render={({ field }) => (
                <FileUpload
                  formatHint="SVG, PNG, JPG, GIF"
                  dimensionHint="(800px x 800px)"
                  aria-label="Upload course image"
                  onFiles={(files: FileWithBase64[]) => field.onChange(files)}
                  value={
                    Array.isArray(field.value)
                      ? field.value?.[0]?.file
                      : field.value
                  }
                />
              )}
            />
          </FromGroup>
          <FromGroup
            label="Course Banner"
            required
            errorMessage={errors.courseBanner?.message as string | undefined}
          >
            <Controller
              name="courseBanner"
              control={control}
              render={({ field }) => (
                <FileUpload
                  formatHint="SVG, PNG, JPG, GIF"
                  dimensionHint="(800px x 800px)"
                  aria-label="Upload course banner"
                  onFiles={(files: FileWithBase64[]) => field.onChange(files)}
                  value={
                    Array.isArray(field.value)
                      ? field.value?.[0]?.file
                      : field.value
                  }
                />
              )}
            />
          </FromGroup>
        </div>
        <FromGroup label="Course Video">
          <Controller
            name="courseVideo"
            control={control}
            render={({ field }) => (
              <FileUpload
                formatHint="SVG, PNG, JPG, GIF"
                dimensionHint="(800px x 800px)"
                aria-label="Upload course video"
                onFiles={(files: FileWithBase64[]) => field.onChange(files)}
                value={
                  Array.isArray(field.value)
                    ? field.value?.[0]?.file
                    : field.value
                }
              />
            )}
            />
        </FromGroup>
        <FromGroup label="Video URL">
          <InputField
            placeholder="Enter Intro video URL"
            {...register("videoUrl")}
          />
        </FromGroup>
      </div>
    </SectionWithHeader>
  );
}

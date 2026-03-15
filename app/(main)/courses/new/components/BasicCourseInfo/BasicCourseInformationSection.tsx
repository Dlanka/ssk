"use client";

import {
  FromGroup,
  InputField,
  SelectField,
  TextAreaField,
} from "@/components/ui/Form";
import Icon from "@/components/ui/Icon";
import { SectionWithHeader } from "@/components/ui";
import { useFormContext } from "react-hook-form";
import type { BasicCourseInfoFormData } from "../../schemas/basic-course-info.schema";

export function BasicCourseInformationSection() {
  const {
    register,
    formState: { errors },
  } = useFormContext<BasicCourseInfoFormData>();

  return (
    <SectionWithHeader
      iconName="layout-dashboard"
      title="Basic Course Information"
    >
      <div className="flex flex-col gap-4">
        <FromGroup
          label="Course Title"
          required
          errorMessage={errors.courseTitle?.message}
        >
          <InputField
            placeholder="Enter your course title"
            {...register("courseTitle")}
            aria-invalid={!!errors.courseTitle}
          />
        </FromGroup>
        <FromGroup label="Subtitle">
          <InputField
            placeholder="Enter your course subtitle"
            {...register("subtitle")}
          />
        </FromGroup>
        <FromGroup
          label="Description"
          required
          errorMessage={errors.description?.message}
        >
          <TextAreaField
            placeholder="Enter course description"
            {...register("description")}
            aria-invalid={!!errors.description}
          />
        </FromGroup>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <FromGroup
            label="Category"
            required
            errorMessage={errors.category?.message}
          >
            <SelectField {...register("category")} aria-invalid={!!errors.category}>
              <option value="">Select course category</option>
            </SelectField>
          </FromGroup>
          <FromGroup label="Sub-Category">
            <SelectField {...register("subCategory")}>
              <option value="">Select course sub-category</option>
            </SelectField>
          </FromGroup>
        </div>
        <FromGroup
          label="Tags"
          required
          errorMessage={errors.tags?.message}
        >
          <InputField
            placeholder="Enter course tags here"
            {...register("tags")}
            aria-invalid={!!errors.tags}
          />
        </FromGroup>
        <FromGroup
          label="Level"
          required
          errorMessage={errors.level?.message}
        >
          <SelectField {...register("level")} aria-invalid={!!errors.level}>
            <option value="">Select course level</option>
          </SelectField>
        </FromGroup>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <FromGroup
            label="Language"
            required
            errorMessage={errors.language?.message}
          >
            <SelectField {...register("language")} aria-invalid={!!errors.language}>
              <option value="">Select course language</option>
            </SelectField>
          </FromGroup>
          <FromGroup
            label="Estimated Duration"
            required
            errorMessage={errors.estimatedDuration?.message}
          >
            <div className="relative w-full">
              <InputField
                className="pr-10 w-full"
                placeholder="Select course duration"
                {...register("estimatedDuration")}
                aria-invalid={!!errors.estimatedDuration}
              />
              <span className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-neutral-500">
                <Icon name="clock" size={20} strokeWidth={2} />
              </span>
            </div>
          </FromGroup>
        </div>
      </div>
    </SectionWithHeader>
  );
}

"use client";

import { FromGroup, InputField } from "@/components/ui/Form";
import Icon from "@/components/ui/Icon";
import { SectionWithHeader } from "@/components/ui";
import { useFormContext } from "react-hook-form";
import type { BasicCourseInfoFormData } from "../../schemas/basic-course-info.schema";

export function CourseAvailabilitySection() {
  const {
    register,
    formState: { errors },
  } = useFormContext<BasicCourseInfoFormData>();

  return (
    <SectionWithHeader
      iconName="calendar-days"
      title="Course Availability"
    >
      <div className="flex flex-col gap-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <FromGroup
            label="Start Date"
            required
            errorMessage={errors.startDate?.message}
          >
            <div className="relative w-full">
              <InputField
                type="date"
                className="pr-10 w-full"
                placeholder="Select course start date"
                {...register("startDate")}
                aria-invalid={!!errors.startDate}
              />
              <span className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-neutral-500">
                <Icon name="calendar" size={20} strokeWidth={2} />
              </span>
            </div>
          </FromGroup>
          <FromGroup
            label="End Date"
            required
            errorMessage={errors.endDate?.message}
          >
            <div className="relative w-full">
              <InputField
                type="date"
                className="pr-10 w-full"
                placeholder="Select course end date"
                {...register("endDate")}
                aria-invalid={!!errors.endDate}
              />
              <span className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-neutral-500">
                <Icon name="calendar" size={20} strokeWidth={2} />
              </span>
            </div>
          </FromGroup>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <FromGroup
            label="Start Time"
            required
            errorMessage={errors.startTime?.message}
          >
            <div className="relative w-full">
              <InputField
                type="time"
                className="pr-10 w-full"
                placeholder="Select course start time"
                {...register("startTime")}
                aria-invalid={!!errors.startTime}
              />
              <span className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-neutral-500">
                <Icon name="clock" size={20} strokeWidth={2} />
              </span>
            </div>
          </FromGroup>
          <FromGroup
            label="End Time"
            required
            errorMessage={errors.endTime?.message}
          >
            <div className="relative w-full">
              <InputField
                type="time"
                className="pr-10 w-full"
                placeholder="Select course end time"
                {...register("endTime")}
                aria-invalid={!!errors.endTime}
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

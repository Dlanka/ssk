"use client";

import { SectionWithHeader } from "@/components/ui";
import { AssessmentTypeAccordion } from "./AssessmentTypeAccordion";
import { useFormContext } from "react-hook-form";
import type { AssessmentConfigurationFormData } from "../../schemas/assessment-configuration.schema";

export function AssessmentTypesSection() {
  const {
    control,
    formState: { errors },
  } = useFormContext<AssessmentConfigurationFormData>();

  return (
    <SectionWithHeader iconName="binoculars" title="Assessment Configuration">
      <div className="flex flex-col gap-4 w-full">
        <div className="flex flex-col gap-1">
          <h3 className="text-base font-semibold leading-6 text-black tracking-normal">
            Assessment Types
          </h3>
          <p className="text-xs font-normal leading-5 text-neutral-variant-500 tracking-normal">
            Select the applicable assessments for this course. Course Quiz is a
            mandatory assessment for every course.
          </p>
        </div>
        <div className="flex flex-col gap-5 w-full max-w-[768px]">
          <AssessmentTypeAccordion
            id="module-quiz"
            label="Module Quiz"
            namePrefix="moduleQuizSettings"
            enabledField="moduleQuizEnabled"
            showCompletionRequired={false}
            control={control}
            errors={errors.moduleQuizSettings}
          />
          <AssessmentTypeAccordion
            id="course-quiz"
            label="Course Quiz"
            namePrefix="courseQuizSettings"
            enabledField="courseQuizEnabled"
            showCompletionRequired={true}
            control={control}
            errors={errors.courseQuizSettings}
          />
        </div>
      </div>
    </SectionWithHeader>
  );
}

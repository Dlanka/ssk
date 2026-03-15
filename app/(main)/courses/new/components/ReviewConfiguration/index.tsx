"use client";

import { useEffect } from "react";
import { SwitchController } from "@/components/ui/Form";
import { LabeledControlRow, SectionWithHeader } from "@/components/ui";
import { useFormContext } from "react-hook-form";
import type { ReviewConfigurationFormData } from "../../schemas/review-configuration.schema";

export function ReviewConfiguration() {
  const {
    formState: { errors },
    watch,
    setValue,
  } = useFormContext<ReviewConfigurationFormData>();

  const reviewsEnabled = watch("reviewsEnabled");
  const useDefaultReviewPolicy = watch("useDefaultReviewPolicy");

  const courseLevelDisabled = !reviewsEnabled || useDefaultReviewPolicy;

  // When Reviews Enabled is off (or Use Default Policy is on), turn off course-level toggles
  useEffect(() => {
    if (courseLevelDisabled) {
      setValue("allowWrittenReview", false);
      setValue("requireCompletionBeforeReview", false);
    }
  }, [courseLevelDisabled, setValue]);

  return (
    <SectionWithHeader
      iconName="clipboard-check"
      title="Review Configuration"
    >
      <div className="flex flex-col gap-4 max-w-[500px]">
        <LabeledControlRow
          label="Reviews Enabled"
          required
          errorMessage={errors.reviewsEnabled?.message}
        >
          <SwitchController<ReviewConfigurationFormData>
            name="reviewsEnabled"
            yesLabel="Yes"
            noLabel="No"
          />
        </LabeledControlRow>
        <LabeledControlRow
          label="Use Default Review Policy"
          required
          errorMessage={errors.useDefaultReviewPolicy?.message}
        >
          <SwitchController<ReviewConfigurationFormData>
            name="useDefaultReviewPolicy"
            yesLabel="Yes"
            noLabel="No"
          />
        </LabeledControlRow>
        <LabeledControlRow
          label="Allow Written Review"
          errorMessage={errors.allowWrittenReview?.message}
        >
          <SwitchController<ReviewConfigurationFormData>
            name="allowWrittenReview"
            yesLabel="Yes"
            noLabel="No"
            disabled={courseLevelDisabled}
          />
        </LabeledControlRow>
        <LabeledControlRow
          label="Require Completion Before Review"
          errorMessage={errors.requireCompletionBeforeReview?.message}
        >
          <SwitchController<ReviewConfigurationFormData>
            name="requireCompletionBeforeReview"
            yesLabel="Yes"
            noLabel="No"
            disabled={courseLevelDisabled}
          />
        </LabeledControlRow>
      </div>
    </SectionWithHeader>
  );
}

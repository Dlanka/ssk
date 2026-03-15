import { z } from "zod";

export const reviewConfigurationSchema = z.object({
  reviewsEnabled: z.boolean(),
  useDefaultReviewPolicy: z.boolean(),
  allowWrittenReview: z.boolean(),
  requireCompletionBeforeReview: z.boolean(),
});

export type ReviewConfigurationFormData = z.infer<
  typeof reviewConfigurationSchema
>;

export const defaultReviewConfigurationValues: ReviewConfigurationFormData = {
  reviewsEnabled: false,
  useDefaultReviewPolicy: false,
  allowWrittenReview: false,
  requireCompletionBeforeReview: false,
};

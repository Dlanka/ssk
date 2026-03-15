import { z } from "zod";

function hasRichTextContent(html: string): boolean {
  if (!html || typeof html !== "string") return false;
  const stripped = html.replace(/<[^>]*>/g, "").trim();
  return stripped.length > 0;
}

export const learningOutcomesSchema = z.object({
  whatYoullLearn: z
    .string()
    .refine(hasRichTextContent, "What you'll learn is required"),
  skillsStudentWillGain: z
    .array(z.string().min(1))
    .min(1, "At least one skill is required"),
  usefulForRoles: z
    .array(z.string().min(1))
    .min(1, "At least one role is required"),
  whatStudentWillGain: z
    .string()
    .refine(hasRichTextContent, "What student will gain is required"),
});

export type LearningOutcomesFormData = z.infer<typeof learningOutcomesSchema>;

export const defaultLearningOutcomesValues: LearningOutcomesFormData = {
  whatYoullLearn: "",
  skillsStudentWillGain: [],
  usefulForRoles: [],
  whatStudentWillGain: "",
};

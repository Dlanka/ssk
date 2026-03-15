import { z } from "zod";

export const quizSettingsSchema = z.object({
  completionRequired: z.boolean().default(true),
  instructions: z.string().optional(),
  attemptLimit: z.string().min(1, "Select limit"),
  cooldownPeriod: z.string().optional(),
  randomiseQuestions: z.boolean().default(true),
  randomiseOptions: z.boolean().default(true),
  passingScoreRequired: z.boolean().default(true),
  passingScorePercent: z
    .string()
    .optional()
    .refine(
      (val) => {
        if (val == null || val === "") return true;
        const num = Number(val);
        return !Number.isNaN(num) && num >= 0 && num <= 100;
      },
      { message: "Enter a value between 0 and 100" }
    ),
});

export type QuizSettingsFormData = z.infer<typeof quizSettingsSchema>;

export const defaultQuizSettingsValues: QuizSettingsFormData = {
  completionRequired: true,
  instructions: "",
  attemptLimit: "",
  cooldownPeriod: "",
  randomiseQuestions: true,
  randomiseOptions: true,
  passingScoreRequired: true,
  passingScorePercent: "",
};

export const ATTEMPT_LIMIT_OPTIONS = [
  { value: "1", label: "1" },
  { value: "2", label: "2" },
  { value: "3", label: "3" },
  { value: "5", label: "5" },
  { value: "unlimited", label: "Unlimited" },
] as const;

export const COOLDOWN_PERIOD_OPTIONS = [
  { value: "", label: "Select period" },
  { value: "0", label: "No cooldown" },
  { value: "1h", label: "1 hour" },
  { value: "24h", label: "24 hours" },
  { value: "7d", label: "7 days" },
] as const;

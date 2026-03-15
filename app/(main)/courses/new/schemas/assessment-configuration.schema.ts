import { z } from "zod";
import {
  quizSettingsSchema,
  defaultQuizSettingsValues,
  type QuizSettingsFormData,
} from "../shared/quiz-settings.schema";

export const scoreMatrixRowSchema = z.object({
  scoreMin: z.number().min(0).max(100),
  scoreMax: z.number().min(0).max(100),
  description: z.string(),
  grade: z.string(),
  passFail: z.enum(["Pass", "Fail"]),
});

export type ScoreMatrixRow = z.infer<typeof scoreMatrixRowSchema>;

export const assessmentConfigurationSchema = z.object({
  moduleQuizEnabled: z.boolean().default(false),
  courseQuizEnabled: z.boolean().default(true),
  moduleQuizSettings: quizSettingsSchema,
  courseQuizSettings: quizSettingsSchema,
  completionMode: z.array(z.string()).default(["Course Quiz"]),
  scoreMatrix: z.array(scoreMatrixRowSchema).default([
    { scoreMin: 85, scoreMax: 100, description: "Excellent", grade: "A", passFail: "Pass" },
    { scoreMin: 75, scoreMax: 84, description: "Superior", grade: "B", passFail: "Pass" },
    { scoreMin: 65, scoreMax: 74, description: "Good", grade: "C", passFail: "Pass" },
  ]),
});

export type AssessmentConfigurationFormData = z.infer<
  typeof assessmentConfigurationSchema
>;

export const defaultAssessmentConfigurationValues: AssessmentConfigurationFormData =
  {
    moduleQuizEnabled: false,
    courseQuizEnabled: true,
    moduleQuizSettings: { ...defaultQuizSettingsValues },
    courseQuizSettings: { ...defaultQuizSettingsValues },
    completionMode: ["Course Quiz"],
    scoreMatrix: [
      { scoreMin: 85, scoreMax: 100, description: "Excellent", grade: "A", passFail: "Pass" },
      { scoreMin: 75, scoreMax: 84, description: "Superior", grade: "B", passFail: "Pass" },
      { scoreMin: 65, scoreMax: 74, description: "Good", grade: "C", passFail: "Pass" },
    ],
  };

export const COMPLETION_MODE_OPTIONS = ["Module Quiz", "Course Quiz"] as const;

export type { QuizSettingsFormData };

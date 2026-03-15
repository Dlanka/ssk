import { z } from "zod";
import {
  quizSettingsSchema,
  type QuizSettingsFormData,
} from "../shared/quiz-settings.schema";

/**
 * Question types per SRS (Create Quiz Pop-Up, Question Type Behaviour Rules).
 * Values: mcq | true-false | multi-select | image-mcq | image-multi-select
 */
export const QUESTION_TYPE_OPTIONS = [
  { value: "mcq", label: "MCQ" },
  { value: "true-false", label: "True-False" },
  { value: "multi-select", label: "Mult-select" },
  { value: "image-mcq", label: "Image MCQ" },
  { value: "image-multi-select", label: "Image Mult-select" },
] as const;

export type QuestionTypeValue = (typeof QUESTION_TYPE_OPTIONS)[number]["value"];

const MULTI_SELECT_QUESTION_TYPES = [
  "multi-select",
  "image-multi-select",
] as const;

const quizOptionSchema = z.object({
  id: z.string(),
  text: z.string(),
  isCorrect: z.boolean(),
  imageUrl: z.string().optional(),
});

const quizQuestionSchema = z
  .object({
    id: z.string(),
    title: z.string().min(1, "Question title is required"),
    type: z.enum([
      "mcq",
      "true-false",
      "multi-select",
      "image-mcq",
      "image-multi-select",
    ]),
    options: z.array(quizOptionSchema),
    explanation: z.string().optional(),
  })
  .superRefine((question, ctx) => {
    if (
      MULTI_SELECT_QUESTION_TYPES.includes(
        question.type as (typeof MULTI_SELECT_QUESTION_TYPES)[number]
      )
    ) {
      const correctCount = question.options.filter((o) => o.isCorrect).length;
      if (correctCount < 1) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          message:
            "Select at least one correct answer for multi-select questions",
          path: ["options"],
        });
      }
    }
  });

export const createQuizSchema = z.object({
  settings: quizSettingsSchema,
  questions: z.array(quizQuestionSchema),
});

export type CreateQuizFormData = z.infer<typeof createQuizSchema>;
export type QuizQuestionItem = z.infer<typeof quizQuestionSchema>;
export type QuizOptionItem = z.infer<typeof quizOptionSchema>;

export const defaultQuizQuestion: Omit<QuizQuestionItem, "id"> = {
  title: "",
  type: "mcq",
  options: [
    { id: "opt-1", text: "", isCorrect: false },
    { id: "opt-2", text: "", isCorrect: false },
  ],
  explanation: "",
};

export function createNewQuizQuestion(id: string): QuizQuestionItem {
  return {
    id,
    ...defaultQuizQuestion,
    options: [
      { id: `${id}-opt-1`, text: "", isCorrect: false },
      { id: `${id}-opt-2`, text: "", isCorrect: false },
    ],
  };
}

export function createQuizDefaultValues(
  settingsDefaults: Partial<QuizSettingsFormData> = {}
): CreateQuizFormData {
  return {
    settings: {
      completionRequired: true,
      instructions: "",
      attemptLimit: "1",
      cooldownPeriod: "",
      randomiseQuestions: true,
      randomiseOptions: true,
      passingScoreRequired: true,
      passingScorePercent: "",
      ...settingsDefaults,
    },
    questions: [],
  };
}

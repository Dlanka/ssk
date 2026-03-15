import { z } from "zod";

function hasRichTextContent(html: string): boolean {
  if (!html || typeof html !== "string") return false;
  const stripped = html.replace(/<[^>]*>/g, "").trim();
  return stripped.length > 0;
}

const lessonTypeEnum = z.enum(["video", "audio", "text"]);

export const createLessonSchema = z
  .object({
    lessonTitle: z.string().min(1, "Lesson title is required"),
    lessonType: lessonTypeEnum,
    lessonDescription: z.string().optional(),
    lessonDuration: z.string().min(1, "Lesson duration is required"),
    // Video lesson fields
    videoUrl: z.string().optional(),
    videoFile: z
      .object({
        file: z.instanceof(File),
        base64: z.string(),
      })
      .optional(),
    transcript: z.string().optional(),
    // Text lesson field
    textContent: z.string().optional(),
  })
  .superRefine((data, ctx) => {
    if (data.lessonType === "video") {
      const hasVideo =
        (data.videoUrl && data.videoUrl.trim().length > 0) ||
        (data.videoFile != null);
      if (!hasVideo) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          message: "Upload a video or enter a video URL",
          path: ["videoUrl"],
        });
      }
    }
    if (data.lessonType === "audio") {
      const hasAudio =
        (data.videoUrl && data.videoUrl.trim().length > 0) ||
        (data.videoFile != null);
      if (!hasAudio) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          message: "Upload audio or enter an audio URL",
          path: ["videoUrl"],
        });
      }
    }
    if (data.lessonType === "text") {
      if (!data.textContent || !hasRichTextContent(data.textContent)) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          message: "Text lesson content is required",
          path: ["textContent"],
        });
      }
    }
  });

export type CreateLessonFormData = z.infer<typeof createLessonSchema>;

export const LESSON_TYPE_OPTIONS = [
  { value: "video", label: "Video" },
  { value: "audio", label: "Audio" },
  { value: "text", label: "Text" },
] as const;

export const LESSON_DURATION_OPTIONS = [
  { value: "5", label: "5 min" },
  { value: "10", label: "10 min" },
  { value: "15", label: "15 min" },
  { value: "30", label: "30 min" },
  { value: "45", label: "45 min" },
  { value: "60", label: "60 min" },
] as const;

export const defaultCreateLessonValues: CreateLessonFormData = {
  lessonTitle: "",
  lessonType: "video",
  lessonDescription: "",
  lessonDuration: "",
  videoUrl: "",
  transcript: "",
  textContent: "",
};

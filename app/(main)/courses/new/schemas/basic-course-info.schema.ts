import { z } from "zod";

export const basicCourseInfoSchema = z
  .object({
    // Basic Course Information
    courseTitle: z.string().min(1, "Course title is required"),
    subtitle: z.string().optional(),
    description: z.string().min(1, "Description is required"),
    category: z.string().min(1, "Please select a category"),
    subCategory: z.string().optional(),
    tags: z.string().min(1, "Tags are required"),
    level: z.string().min(1, "Please select a level"),
    language: z.string().min(1, "Please select a language"),
    estimatedDuration: z.string().min(1, "Estimated duration is required"),

    // Media & Branding
    courseImage: z
      .any()
      .refine(
        (v) =>
          v != null &&
          (Array.isArray(v) ? v.length > 0 : typeof v === "object"),
        "Course image is required"
      ),
    courseBanner: z
      .any()
      .refine(
        (v) =>
          v != null &&
          (Array.isArray(v) ? v.length > 0 : typeof v === "object"),
        "Course banner is required"
      ),
    courseVideo: z.any().optional(),
    videoUrl: z.string().optional(),

    // Course Availability
    startDate: z.string().min(1, "Start date is required"),
    endDate: z.string().min(1, "End date is required"),
    startTime: z.string().min(1, "Start time is required"),
    endTime: z.string().min(1, "End time is required"),
  })
  .refine(
    (data) => {
      const start = new Date(`${data.startDate}T${data.startTime}`);
      const end = new Date(`${data.endDate}T${data.endTime}`);
      return end > start;
    },
    { message: "End date/time must be after start date/time", path: ["endDate"] }
  );

export type BasicCourseInfoFormData = z.infer<typeof basicCourseInfoSchema>;

export const defaultBasicCourseInfoValues: BasicCourseInfoFormData = {
  courseTitle: "",
  subtitle: "",
  description: "",
  category: "",
  subCategory: "",
  tags: "",
  level: "",
  language: "",
  estimatedDuration: "",
  courseImage: undefined,
  courseBanner: undefined,
  courseVideo: undefined,
  videoUrl: "",
  startDate: "",
  endDate: "",
  startTime: "",
  endTime: "",
};

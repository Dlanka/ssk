import { tv, VariantProps } from "@/utils/tv";

export const lessonItem = tv({
  base: [
    "flex items-center gap-4 px-4 py-3",
    "transition-colors duration-200",
    "cursor-pointer rounded-2xl",
  ],
  variants: {
    isActive: {
      true: "bg-neutral-variant-100 shadow-lesson-item",
      false: "hover:bg-neutral-50",
    },
    isCompleted: {
      true: "",
      false: "",
    },
  },
  defaultVariants: {
    isActive: false,
    isCompleted: false,
  },
});

export type LessonItemVariants = VariantProps<typeof lessonItem>;

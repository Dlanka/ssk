import { tv } from "@/utils/tv";

export const badge = tv({
  base: [
    "inline-flex items-center justify-center rounded-lg border px-4 py-0.5",
    "text-sm font-medium",
  ].join(" "),
  variants: {
    tone: {
      primary: "border-primary-400 bg-primary-50 text-primary-900",
      info: "border-info-400 bg-info-50 text-info-900",
      warning: "border-warning-400 bg-warning-50 text-warning-900",
      success: "border-success-400 bg-success-50 text-success-900",
      error: "border-error-400 bg-error-100 text-error-950",
      neutral: "border-neutral-300 bg-neutral-100 text-neutral-900",
    },
  },
  defaultVariants: {
    tone: "neutral",
  },
});

import { tv, VariantProps } from "tailwind-variants";

export const chipItem = tv({
  base: "inline-flex items-center font-medium rounded-full",
  variants: {
    size: {
      sm: "px-2.5 py-1 text-xs",
      md: "px-3 py-1.5 text-sm",
      lg: "px-4 py-2 text-base",
    },
    variant: {
      info: "bg-info-100 border border-info-300 text-info-900",
      primary: "bg-primary-100 border border-primary-300 text-primary-900",
      secondary:
        "bg-secondary-100 border border-secondary-500 text-secondary-900",
      success: "bg-success-100 border border-success-300 text-success-900",
      warning: "bg-warning-100 border border-warning-300 text-warning-900",
      neutral: "bg-neutral-100 border border-neutral-300 text-neutral-900",
    },
  },
  defaultVariants: {
    size: "md",
    variant: "info",
  },
});

export type ChipItemVariants = VariantProps<typeof chipItem>;

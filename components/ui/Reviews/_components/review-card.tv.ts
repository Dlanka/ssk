import { tv, VariantProps } from "@/utils/tv";

export const reviewCard = tv({
  base: [
    "bg-white border border-neutral-variant-300",
    "px-4 py-4 md:px-6",
    // "transition-shadow",
  ],
  variants: {
    variant: {
      default: "bg-white",
      neutral: "bg-neutral-50",
    },

    rounded: {
      none: "rounded-none",
      sm: "rounded-sm",
      md: "rounded-md",
      lg: "rounded-lg",
      xl: "rounded-xl",
      "2xl": "rounded-2xl",
    },
  },
  defaultVariants: {
    variant: "default",
    rounded: "lg",
  },
});

export type ReviewCardVariants = VariantProps<typeof reviewCard>;

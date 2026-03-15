import { tv, VariantProps } from "@/utils/tv";

export const ratingBar = tv({
  slots: {
    container: "flex items-center gap-3",
    label: "flex items-center gap-1 min-w-8",
    star: "text-[#FFB800] fill-[#FFB800]",
    number: "text-sm text-neutral-400 font-medium",
    barContainer:
      "flex-1 h-3 bg-neutral-variant-200 rounded-full overflow-hidden",
    barFill: "h-full bg-secondary-500 rounded-full transition-all",
    percentage: "text-sm text-neutral-400 min-w-[40px] ",
  },
  variants: {
    size: {
      sm: {
        label: "min-w-8",
        number: "text-xs",
        percentage: "text-xs min-w-[35px]",
        barContainer: "h-3",
      },
      md: {
        label: "min-w-8",
        number: "text-base",
        percentage: "text-base min-w-[40px]",
        barContainer: "h-3",
      },
      lg: {
        label: "min-w-8",
        number: "text-base",
        percentage: "text-base min-w-[45px]",
        barContainer: "h-3",
      },
    },
  },
  defaultVariants: {
    size: "md",
  },
});

export type RatingBarVariants = VariantProps<typeof ratingBar>;

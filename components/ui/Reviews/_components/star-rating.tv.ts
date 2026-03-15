import { tv, VariantProps } from "@/utils/tv";

export const starRating = tv({
  slots: {
    container: "flex items-center gap-1",
    star: "transition-colors",
    starFilled: "text-yellow-500 fill-yellow-500",
    starEmpty: "text-neutral-variant-200 fill-neutral-variant-200",
  },
  variants: {
    size: {
      sm: {
        container: "gap-0.5",
        star: "w-3 h-3",
      },
      md: {
        container: "gap-1",
        star: "w-4 h-4",
      },
      lg: {
        container: "gap-2",
        star: "w-5 h-5",
      },
    },
  },
  defaultVariants: {
    size: "lg",
  },
});

export type StarRatingVariants = VariantProps<typeof starRating>;

import { tv, VariantProps } from "@/utils/tv";

export const ratingBadge = tv({
  slots: {
    container: "flex items-center gap-2",
    badge: [
      "border-2 border-yellow-600 bg-white text-yellow-700",
      "font-semibold rounded-lg",
      "px-3 py-2 flex items-center justify-center",
      "w-10 h-9 text-sm",
    ],
    stars: "flex items-center",
  },
  variants: {
    size: {
      sm: {
        badge: "px-2 py-1.5 w-9 h-8 text-xs",
      },
      md: {
        badge: "px-3 py-2 w-10 h-9 text-sm",
      },
      lg: {
        badge: "px-4 py-2.5 w-12 h-10 text-base",
      },
    },
  },
  defaultVariants: {
    size: "md",
  },
});

export type RatingBadgeVariants = VariantProps<typeof ratingBadge>;

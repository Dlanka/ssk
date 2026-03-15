import { tv } from "@/utils/tv";

export const learnerReviews = tv({
  slots: {
    container: "w-full",
    header:
      "flex flex-col sm:flex-row sm:items-center justify-between mb-6 sm:mb-4 gap-2 ",
    ratingBadge: "shrink-0",
  },
});

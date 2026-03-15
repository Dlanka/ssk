import { tv } from "@/utils/tv";

export const reviewItemsList = tv({
  slots: {
    container: "flex flex-col gap-3",
    emptyState: ["text-center py-12", "text-neutral-variant-500"],
    emptyStateText: "text-base",
  },
});

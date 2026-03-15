import { tv, VariantProps } from "@/utils/tv";

export const continueCourseCard = tv({
  slots: {
    root: "bg-white rounded-xl border border-neutral-200 overflow-hidden transition-shadow hover:shadow-md",
    topSection: "flex gap-5 p-4",
    imageContainer: "shrink-0 relative hidden  sm:block",
    image: " w-48 h-48 md:w-56 md:h-56 rounded-lg object-cover",
    infoContainer: "flex-1 flex flex-col  relative pt-4",
    level: "text-base text-neutral-variant-500 font-medium",
    title: "text-xl md:text-2xl font-bold text-primary-950 leading-relaxed",
    description:
      "text-sm text-neutral-variant-600 line-clamp-1 leading-relaxed mb-2",
    metadataRow:
      "flex items-center gap-4 text-xs text-neutral-primary-500 mb-2",
    metadataItem: "flex items-center gap-1.5 ",
    progressContainer: "flex flex-col gap mb-5",
    progressLabel:
      "text-sm text-neutral-variant-500 font-bold flex items-center justify-between mb-px",
    progressBarContainer: "flex items-center gap-2",
    progressBar:
      "flex-1 h-2 bg-neutral-variant-200 rounded-full overflow-hidden",
    progressBarFill: "h-full bg-secondary-500 transition-all duration-300",
    progressPercentage:
      "text-xs text-neutral-variant-500 font-medium min-w-10 text-right",
    statusBadge: "absolute top-0 right-0 px-2 rounded-md text-base font-bold ",
    bottomSection:
      "flex items-center justify-between px-4 py-3 border-t border-neutral-200",
    moduleCounter: "text-sm text-neutral-variant-600 font-medium",
    resumeButton: "",
    resumeButtonContainer: "flex justify-end gap-4 items-center",
    timeRemaining: "text-sm text-neutral-500 font-medium",
  },
  variants: {
    status: {
      "in-progress": {
        statusBadge: "text-yellow-900",
      },
      completed: {
        statusBadge: "text-success-700",
      },
      new: {
        statusBadge: "text-info-700",
      },
    },
  },
  defaultVariants: {
    status: "in-progress",
  },
});

export type ContinueCourseCardVariants = VariantProps<
  typeof continueCourseCard
>;

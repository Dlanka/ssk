import { tv, VariantProps } from "@/utils/tv";

export const recommendedCourseCard = tv({
  slots: {
    root: "bg-white rounded-xl border border-neutral-200 overflow-hidden transition-shadow hover:shadow-md cursor-pointer flex flex-col w-full",
    imageContainer: "w-full aspect-17/8 relative overflow-hidden",
    image: "w-full h-full object-cover",
    contentContainer: "flex-1 flex flex-col gap-1 py-2 px-4 pb-4",
    level: "text-xs text-neutral-variant-500 font-semibold",
    title: "text-lg md:text-xl font-bold text-primary-950 line-clamp-1",
    description: "text-xs text-neutral-variant-600 line-clamp-2",
    metadataRow:
      "flex items-center gap-4 text-xs text-neutral-variant-500 mt-2",
    metadataItem: "flex items-center gap-1 text-primary-950 font-medium",
    statusBadge: "w-full mt-3 flex justify-center",
    statusBadgeInner: "px-4 py-1 text-xs font-bold w-full text-center",
  },
  variants: {
    status: {
      assigned: {
        statusBadgeInner: "text-info-900 bg-info-100",
      },
      enrolled: {
        statusBadgeInner: "text-primary-900 bg-primary-100",
      },
      completed: {
        statusBadgeInner: "text-success-900 bg-success-100",
      },
      "in-progress": {
        statusBadgeInner: "text-orange-900 bg-orange-100",
      },
    },
  },
  defaultVariants: {
    status: "assigned",
  },
});

export type RecommendedCourseCardVariants = VariantProps<
  typeof recommendedCourseCard
>;

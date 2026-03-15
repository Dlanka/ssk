import { tv, VariantProps } from "@/utils/tv";

export const progressbar = tv({
  slots: {
    badge:
      "bg-accent-500 text-white px-3 py-0.5 rounded-lg text-sm md:text-lg font-bold",
    progressContainer:
      "grid auto-cols-[4px] grid-flow-col gap-2 overflow-hidden",
    segment: "rounded-sm transition-all duration-300 h-9",
    segmentActive: "bg-accent-500",
    segmentInactive: "bg-neutral-variant-300",
    footer: "text-sm md:text-base text-neutral-variant-500 font-normal",
  },
});

export type ProgressBarVariants = VariantProps<typeof progressbar>;

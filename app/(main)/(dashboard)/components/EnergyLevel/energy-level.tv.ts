import { tv, VariantProps } from "@/utils/tv";

export const energyLevel = tv({
  slots: {
    progressContainer: "relative flex items-center justify-center mb-2",
    svgContainer: "w-full max-w-[300px] mx-auto",
    metricsContainer:
      "absolute bottom-0 flex flex-col items-center justify-center",
    currentValue: "text-3xl lg:text-3xl font-bold text-primary-950",
    period: "text-sm md:text-base text-primary-950 font-normal",
    footer: "text-center text-sm text-neutral-variant-500 font-normal",
    badge: "text-sm text-white font-normal bg-primary-500 px-2 py-1 rounded-lg",
  },
});

export type EnergyLevelVariants = VariantProps<typeof energyLevel>;

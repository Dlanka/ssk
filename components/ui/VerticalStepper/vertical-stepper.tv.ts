import { tv, type VariantProps } from "@/utils/tv";

export const verticalStepper = tv({
  slots: {
    root: "flex flex-col ",
    stepRow: "flex items-center gap-4 relative ",
    stepRowActive:
      "rounded-xl border border-primary-200 bg-primary-100 py-4 pr-3 pl-2 -ml-2",
    leftColumn: "relative flex flex-col items-center shrink-0 w-8 min-h-full",
    lineRow: "flex items-stretch min-h-4 my-2",
    lineColumn: "w-8 flex justify-center shrink-0",
    line: "w-0.5 min-h-full bg-neutral-300",
    lineCompleted: "bg-primary-500",
    circle:
      "size-5 leading-relaxed rounded-full flex items-center justify-center text-xs font-medium shrink-0 z-1",
    label: "text-base font-medium flex-1 min-w-0 truncate leading-relaxed ",
    circleActive: "",
  },
  variants: {
    stepStatus: {
      active: {
        circle:
          "bg-primary-500 text-white shadow-[0_2px_4px_0_rgba(0,0,0,0.25)]",
        label: "text-neutral-900",
      },
      completed: {
        circle:
          "bg-primary-500 text-white shadow-[0_2px_4px_0_rgba(0,0,0,0.25)]",
        label: "text-neutral-600",
      },
      inactive: {
        circle: "bg-neutral-300 text-white",
        label: "text-neutral-400",
      },
    },
  },
  defaultVariants: {
    stepStatus: "inactive",
  },
});

export type VerticalStepperVariants = VariantProps<typeof verticalStepper>;

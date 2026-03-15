import { tv, type VariantProps } from "@/utils/tv";

export const stepItem = tv({
  slots: {
    root: "group flex items-center gap-4 flex-col w-full",
    circleRoot: "flex w-full justify-center relative items-center",
    circle:
      "size-10 z-10 rounded-full flex justify-center items-center text-white text-sm",
    line: "absolute h-[3px] w-full group-first:w-1/2 group-last:w-1/2 group-first:right-0 group-last:left-0 bg-neutral-300",
    itemLabel: "font-bold text-center text-sm text-neutral-400 hidden sm:block",
  },
  variants: {
    status: {
      completed: {},
      active: {},
      upcoming: {},
    },
  },

  compoundVariants: [
    {
      status: ["active", "completed"],
      class: {
        circle: "bg-primary-500",
        itemLabel: "text-primary-900",
      },
    },
    {
      status: "active",
      class: {
        circle: "shadow-[0_4px_4px_0_rgba(0,0,0,0.25)]",
      },
    },
    {
      status: "upcoming",
      class: {
        circle: "bg-neutral-300",
      },
    },
  ],

  defaultVariants: {
    status: "upcoming",
  },
});

export type StepVariants = VariantProps<typeof stepItem>;

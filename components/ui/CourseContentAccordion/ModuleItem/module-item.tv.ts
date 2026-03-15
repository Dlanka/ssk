import { tv, VariantProps } from "@/utils/tv";

export const moduleItem = tv({
  base: ["rounded-2xl", "overflow-hidden", "transition-all duration-200"],
  variants: {
    isExpanded: {
      true: "",
      false: "bg-neutral-variant-100",
    },
    isLocked: {
      true: "",
      false: "",
    },
  },
  defaultVariants: {
    isExpanded: false,
    isLocked: false,
  },
});

export const moduleHeader = tv({
  base: [
    "px-4 py-4 md:px-6 md:py-4",
    "flex flex-col gap-2",
    "cursor-pointer",
    "transition-colors duration-200",
  ],
  variants: {
    isExpanded: {
      true: "bg-white",
      false: "",
    },
  },
  defaultVariants: {
    isExpanded: false,
  },
});

export const moduleContent = tv({
  base: ["px-3", "py-2", "space-y-1"],
});

export type ModuleItemVariants = VariantProps<typeof moduleItem>;

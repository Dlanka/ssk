import { tv, VariantProps } from "@/utils/tv";

export const innerPageHeader = tv({
  slots: {
    root: "w-full bg-white flex items-center justify-between px-4 md:px-6 pt-5 pb-4 lg:pb-6",
    leftBlock: "flex items-center gap-3 md:gap-4 pr-4",
    backButton:
      "flex items-center justify-center min-w-10 h-10 md:w-13 md:h-9 rounded-xl bg-neutral-100 hover:bg-neutral-200 active:bg-neutral-300 transition-colors duration-200 focus:outline-none ",
    backIcon: "text-neutral-700 w-5 h-5 md:w-6 md:h-6 cursor-pointer",
    title: "text-base md:text-2xl font-bold text-primary-900 line-clamp-1",
    rightBlock: "flex items-center gap-2 md:gap-3",
    content: "flex-1 w-full min-h-0",
  },
  variants: {
    hasTitle: {
      true: "",
      false: "",
    },
    hasActions: {
      true: "",
      false: "",
    },
  },
  defaultVariants: {
    hasTitle: false,
    hasActions: false,
  },
});

export type InnerPageHeaderVariants = VariantProps<typeof innerPageHeader>;

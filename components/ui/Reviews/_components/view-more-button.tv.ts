import { tv, VariantProps } from "@/utils/tv";

export const viewMoreButton = tv({
  base: [
    "px-6 py-3 rounded-full border border-[#1CC071]",
    "text-[#1CC071] font-medium text-sm md:text-base",
    "bg-transparent hover:bg-[#1CC071] hover:text-white",
    "transition-colors cursor-pointer",
    "disabled:opacity-50 disabled:cursor-not-allowed",
  ],
  variants: {
    isLoading: {
      true: "opacity-50 cursor-wait",
      false: "",
    },
  },
  defaultVariants: {
    isLoading: false,
  },
});

export type ViewMoreButtonVariants = VariantProps<typeof viewMoreButton>;

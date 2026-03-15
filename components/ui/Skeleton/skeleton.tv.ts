import { tv, type VariantProps } from "@/utils/tv";

export const skeleton = tv({
  base: "bg-neutral-200 relative overflow-hidden",
  variants: {
    variant: {
      text: "rounded",
      circular: "rounded-full",
      rectangular: "rounded-none",
      rounded: "rounded-lg",
    },
    size: {
      sm: "size-4",
      md: "size-6",
      lg: "size-8",
      xl: "size-12",
    },
    width: {
      full: "w-full",
      auto: "w-auto",
      "1/2": "w-1/2",
      "1/3": "w-1/3",
      "2/3": "w-2/3",
      "1/4": "w-1/4",
      "3/4": "w-3/4",
    },
    height: {
      auto: "h-auto",
      "4": "h-4",
      "5": "h-5",
      "6": "h-6",
      "8": "h-8",
      "10": "h-10",
      "12": "h-12",
      "16": "h-16",
      "20": "h-20",
      "24": "h-24",
      "32": "h-32",
    },
    animation: {
      shimmer:
        "bg-linear-to-r from-neutral-200 via-neutral-100 to-neutral-200 bg-size-[200%_100%] animate-[skeleton-shimmer_1.5s_ease-in-out_infinite]",
      pulse: "animate-pulse",
    },
  },
  defaultVariants: {
    variant: "rounded",
    animation: "shimmer",
    width: "full",
    height: "auto",
  },
});

export type SkeletonVariants = VariantProps<typeof skeleton>;

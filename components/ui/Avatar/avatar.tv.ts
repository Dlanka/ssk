import { tv, VariantProps } from "tailwind-variants";

export const avatar = tv({
  base: "relative flex items-center justify-center overflow-hidden w-full h-full bg-neutral-variant-200",
  variants: {
    size: {
      "32": "min-w-8 min-h-8 max-w-8 max-h-8",
      "36": "min-w-9 min-h-9 max-w-9 max-h-9",
      "40": "min-w-10 min-h-10 max-w-10 max-h-10",
      "48": "min-w-12 min-h-12 max-w-12 max-h-12",
    },
    rounded: {
      full: "rounded-full",
    },
  },

  defaultVariants: {
    size: "48",
    rounded: "full",
  },
});

export type AvatarVariants = VariantProps<typeof avatar>;

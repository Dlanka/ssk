import { tv } from "tailwind-variants";

export const formField = tv({
  base: [
    "w-full h-12 px-4 border border-neutral-variant-200 rounded bg-white",
    "placeholder:text-neutral-variant-300 text-neutral-900",
    "focus:outline-none focus:border-primary-500",
  ].join(" "),
  variants: {
    scale: {
      sm: "h-9",
      md: "h-10",
      lg: "h-12",
    },
  },
  defaultVariants: {
    scale: "sm",
  },
});

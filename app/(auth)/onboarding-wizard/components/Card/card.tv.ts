import { tv, VariantProps } from "tailwind-variants";

export const card = tv({
  base: "relative flex flex-col cursor-pointer items-center gap-4 p-7 rounded-2xl border bg-white transition-shadow focus:outline-none w-full max-w-[236px] min-w-[236px]",

  variants: {
    selected: {
      true: "border-primary-400 bg-primary-100 shadow-sm",
      false: "bg-white border-neutral-400 hover:shadow-sm",
    },
  },
  defaultVariants: {
    selected: false,
  },
});

export type CardVariants = VariantProps<typeof card>;

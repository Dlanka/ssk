import { tv, VariantProps } from "tailwind-variants";

export const menu = tv({
  slots: {
    root: "flex items-center justify-center px-5 py-4 rounded-xl text-primary-900",
    iconRoot: "flex items-center justify-center text-inherit",
    labelRoot:
      "flex items-center justify-center ml-4 text-body font-medium text-inherit",
  },
});

export type MenuItemVariants = VariantProps<typeof menu>;

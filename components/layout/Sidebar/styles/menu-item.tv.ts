import { tv, VariantProps } from "tailwind-variants";

export const menuItem = tv({
  slots: {
    root: "flex items-center px-5 py-4 rounded-xl text-primary-900 min-w-0 ",
    iconRoot: "flex items-center justify-center text-2xl",
    labelRoot:
      "flex items-center justify-start ml-4 text-sm font-medium text-inherit min-w-0",
  },
  variants: {
    active: {
      true: {
        root: "bg-primary-500 text-white",
        labelRoot: "text-shadow-[0_0_16px_#FFF]",
      },
      false: {
        root: "bg-transparent hover:bg-primary-100",
      },
    },
    expanded: {
      true: {
        root: "w-full",
      },
      false: {
        root: "w-auto",
        labelRoot: "md:hidden",
      },
    },
  },

  defaultVariants: {
    active: false,
    expanded: true,
  },
});

export type MenuItemVariants = VariantProps<typeof menuItem>;

import { tv, VariantProps } from "tailwind-variants";

export const sidebar = tv({
  base: "flex flex-col z-9 py-4 shadow-sidebar w-sidebar-expanded bg-white duration-300 ease-in-out",
  variants: {
    state: {
      expanded: "md:w-sidebar-expanded",
      collapse: "md:w-sidebar-collapse",
    },
  },
  defaultVariants: {
    state: "expanded",
  },
});

export type SidebarVariants = VariantProps<typeof sidebar>;

import { tv, VariantProps } from "@/utils/tv";

export const sectionHeader = tv({
  slots: {
    container: "flex items-center justify-between",
    left: "flex flex-col",
    title: "font-bold text-primary-900",
    subtitle: "text-sm text-neutral-variant-400",
    right: "flex items-center",
  },
  variants: {
    size: {
      sm: {
        title: "text-lg",
        subtitle: "text-xs",
      },
      md: {
        title: "text-xl",
        subtitle: "text-sm",
      },
      lg: {
        title: "text-2xl",
        subtitle: "text-sm",
      },
    },
  },
  defaultVariants: {
    size: "md",
  },
});

export type SectionHeaderVariants = VariantProps<typeof sectionHeader>;

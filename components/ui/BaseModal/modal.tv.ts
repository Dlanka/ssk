import { tv, VariantProps } from "@/utils/tv";

export const modal = tv({
  slots: {
    backdrop:
      "fixed inset-0 z-80 flex items-center justify-center p-4 overflow-y-auto bg-black/80",
    content:
      "relative bg-white shadow-lg w-full max-h-[calc(100vh-2rem)] overflow-hidden flex flex-col",
    scrollable: "flex-1 min-h-0",
    closeButton:
      "absolute top-4 right-4 z-10 flex items-center justify-center w-8 h-8 rounded-full hover:bg-gray-100 transition-colors cursor-pointer",
  },
  variants: {
    scrollable: {
      true: {
        scrollable: "overflow-y-auto flex-1 min-h-0",
      },
      false: {
        scrollable: "flex-1 min-h-0 flex flex-col overflow-hidden",
      },
    },
    radius: {
      sm: {
        content: "rounded-sm",
      },
      md: {
        content: "rounded-md",
      },
      lg: {
        content: "rounded-lg",
      },
      xl: {
        content: "rounded-xl",
      },
      "2xl": {
        content: "rounded-2xl",
      },
      "3xl": {
        content: "rounded-3xl",
      },
      "4xl": {
        content: "rounded-4xl",
      },
    },
  },
  defaultVariants: {
    radius: "md",
    scrollable: true,
  },
});

export type ModalVariants = VariantProps<typeof modal>;

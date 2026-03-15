import { tv } from "@/utils/tv";

export const iconButton = tv({
  slots: {
    root: [
      "cursor-pointer shrink-0 rounded p-0 transition-colors",
      "focus:outline-none focus-visible:ring-2 focus-visible:ring-primary-500 focus-visible:ring-offset-1",
    ].join(" "),
    label: "text-neutral-variant-900",
  },
  variants: {
    appearance: {
      icon: {},
      iconWithLabel: {},
    },
    tone: {
      primary: {},
      neutral: {},
    },
    size: {
      sm: {},
      md: {},
    },
  },
  compoundVariants: [
    { appearance: "icon", class: { root: "flex items-center justify-center" } },
    { appearance: "icon", tone: "primary", class: { root: "text-primary-500 hover:text-primary-600" } },
    { appearance: "icon", tone: "neutral", class: { root: "text-neutral-600 hover:text-neutral-900" } },
    { appearance: "icon", size: "sm", class: { root: "size-8" } },
    { appearance: "icon", size: "md", class: { root: "size-10" } },
    {
      appearance: "iconWithLabel",
      class: {
        root: "flex items-center gap-2 text-sm font-normal text-primary-500 hover:opacity-80 w-auto min-w-0 h-auto min-h-0",
      },
    },
  ],
  defaultVariants: {
    appearance: "icon",
    tone: "neutral",
    size: "md",
  },
});

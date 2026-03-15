import { tv } from "tailwind-variants";

export const fileUpload = tv({
  slots: {
    root: [
      "w-full min-h-[160px] rounded border-2 border-dashed border-neutral-variant-200 bg-white",
      "flex flex-col items-center justify-center py-8 px-6",
      "cursor-pointer transition-colors hover:border-primary-300 hover:bg-primary-50/50",
      "focus-within:outline-none focus-within:ring-2 focus-within:ring-primary-500 focus-within:ring-offset-2",
    ].join(" "),
    iconWrapper: [
      "flex items-center justify-center w-10 h-10 min-h-10 rounded-full bg-primary-100 text-primary-600",
    ].join(" "),
    title: "text-sm font-semibold leading-normal text-neutral-900 mt-2",
    hint: "text-xs font-normal leading-normal text-neutral-400",
  },
  variants: {
    isDragActive: {
      true: {
        root: "border-primary-400 bg-primary-50",
      },
      false: {},
    },
    disabled: {
      true: {
        root: "cursor-not-allowed opacity-60 hover:border-neutral-variant-200 hover:bg-white",
      },
      false: {},
    },
  },
  defaultVariants: {
    isDragActive: false,
    disabled: false,
  },
});

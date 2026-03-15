import { tv } from "@/utils/tv";

export const switchRoot = tv({
  base: [
    "inline-flex items-center justify-center overflow-hidden rounded-5xl bg-[#EEF8F8]",
    "cursor-pointer select-none transition-colors duration-200 ease-out",
  ].join(" "),
  variants: {
    disabled: {
      true: "cursor-not-allowed opacity-70",
      false: "",
    },
  },
  defaultVariants: {
    disabled: false,
  },
});

/** Figma: selected/unselected colors by state. No selected = slate; Yes selected = blue. */
export const switchOption = tv({
  base: [
    "flex items-center justify-center gap-1 rounded-5xl px-2 py-1",
    "text-[13px] leading-[1.4] font-normal font-['Roboto',sans-serif]",
    "transition-colors duration-200 ease-out",
  ].join(" "),
  variants: {
    // Which option is on (drives palette: slate when No, blue when Yes)
    state: {
      slate: "",
      blue: "",
    },
    // This segment is selected (filled) vs unselected (text only)
    selected: {
      true: "text-white",
      false: "bg-transparent",
    },
    disabled: {
      true: "cursor-not-allowed opacity-70",
      false: "cursor-pointer",
    },
  },
  compoundVariants: [
    { state: "slate", selected: true, className: "bg-[#97ADB4]" },
    { state: "slate", selected: false, className: "text-[#97ADB4]" },
    { state: "blue", selected: true, className: "bg-primary-500" },
    { state: "blue", selected: false, className: "text-primary-500" },
  ],
  defaultVariants: {
    state: "slate",
    selected: false,
    disabled: false,
  },
});

import { tv } from "@/utils/tv";

export const sectionWithHeader = tv({
  slots: {
    root: "flex flex-col w-full py-7 px-6 bg-white rounded-2xl",
    header: "flex flex-col gap-1 mb-6",
    headerRow: "flex items-center gap-3",
    icon: "shrink-0 text-black",
    title: "text-lg font-semibold text-black leading-normal",
    subtitle: "text-neutral-variant-500 text-xs italic leading-normal",
    body: "flex flex-col min-w-0",
  },
});

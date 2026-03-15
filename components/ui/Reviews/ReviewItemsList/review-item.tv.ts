import { tv } from "@/utils/tv";

export const reviewItem = tv({
  slots: {
    container: "relative flex flex-col gap-4",
    actions: "flex items-center gap-2",
    actionButton: [
      "p-1 text-black",
      "hover:text-neutral-variant-700 hover:bg-neutral-variant-100",
      "rounded transition-colors",
      "cursor-pointer",
    ],
    rating: "flex items-center",
    text: "text-base md:text-lg text-primary-950 leading-relaxed",
    userInfo: "",
  },
});

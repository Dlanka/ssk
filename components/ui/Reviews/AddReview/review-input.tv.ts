import { tv } from "@/utils/tv";

export const reviewInput = tv({
  slots: {
    container: "flex items-center gap-3",
    avatar: "shrink-0",
    inputContainer: "flex-1",
    input: [
      "border-neutral-variant-200",
      "placeholder:text-neutral-variant-500",
      "rounded-lg",
    ],
    sendButton: [
      "flex items-center justify-center",
      "text-primary-500",
      "hover:text-primary-600",
      "disabled:text-neutral-variant-300",
      "disabled:cursor-not-allowed",
      "transition-colors",
      "cursor-pointer",
      "p-2",
    ],
  },
});

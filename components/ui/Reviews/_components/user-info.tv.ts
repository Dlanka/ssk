import { tv, VariantProps } from "@/utils/tv";

export const userInfo = tv({
  slots: {
    container: "flex items-center gap-4",
    avatar: "shrink-0",
    content: "flex flex-col",
    name: "font-semibold text-primary-950 text-base md:text-lg",
    date: "text-xs text-neutral-primary-950",
  },
});

export type UserInfoVariants = VariantProps<typeof userInfo>;

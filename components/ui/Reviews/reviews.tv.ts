import { tv } from "@/utils/tv";

export const reviews = tv({
  slots: {
    container: "w-full flex flex-col gap-3",
    title: "text-xl md:text-2xl font-bold text-primary-900",
    sections: "flex flex-col gap-6 md:gap-8",
    viewMoreContainer: "flex justify-center ",
  },
});

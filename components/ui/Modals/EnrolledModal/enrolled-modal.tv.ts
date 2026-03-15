import { tv } from "@/utils/tv";

export const enrolledModal = tv({
  slots: {
    topSection:
      "absolute w-full min-h-[180px] xl:min-h-[206px] overflow-hidden rounded-t-2xl",
    bgImage: "object-cover object-top",
    content:
      "flex flex-col items-center pt-28 pb-12 px-10 md:px-16 text-center gap-6",
    heading: "text-3xl xl:text-4xl font-bold text-primary-950",
    subtext: "text-base md:text-xl text-primary-900 ",
    courseTitle: "text-xl md:text-3xl font-bold text-primary-900 ",
    message: "text-base md:text-xl text-primary-900 ",
    cta: "w-full max-w-[200px]",
  },
});

export type EnrolledModalVariants = ReturnType<typeof enrolledModal>;

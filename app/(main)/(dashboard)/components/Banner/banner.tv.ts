import { tv, VariantProps } from "@/utils/tv";

export const banner = tv({
  slots: {
    container:
      "relative w-full overflow-hidden min-h-[400px] md:min-h-[450px] lg:min-h-[500px] bg-linear-[180deg,#F6F9FF_0%,#F7F8FF_50%,#FFF7F5_100%]",
    bgGridLayer:
      "absolute inset-0 w-full h-full bg-cover z-0 bg-position-center bg-no-repeat opacity-[0.1]",
    bgElementsLayer:
      "absolute inset-0 w-full h-full bg-cover z-1 bg-position-center bg-no-repeat",
    content:
      "relative z-10 flex flex-col md:flex-row md:items-center gap-6 md:gap-8 lg:gap-12 p-6 md:p-8 lg:p-12 min-h-[400px] md:min-h-[450px] lg:min-h-[500px]",
    leftSection:
      "sm:max-w-3/4 md:max-w-1/2 w-full flex flex-col md:w-auto justify-start md:justify-center",
    greeting:
      "text-lg md:text-xl lg:text-2xl font-normal text-primary-950 mb-4 lg:mb-5",
    message:
      "text-2xl md:text-3xl lg:text-4xl font-bold text-primary-950 leading-tight mb-6 lg:mb-12 relative",
    messageHighlight: "relative inline-block",
    messageUnderline: "absolute -bottom-4 left-0 h-[18px] w-full",
    archetypeInfo: "flex flex-col gap-4 lg:gap-5 mb-4 lg:mb-5",
    archetypeTitle:
      "text-sm md:text-base lg:text-lg text-neutral-variant-500 font-normal",
    archetypeName: "font-bold text-neutral-variant-600",
    archetypeDescription:
      "text-xs md:text-sm lg:text-base text-neutral-variant-500",
    buttonWrapper: "mt-2 md:mt-4 w-full md:w-auto",
    rightSection:
      "md:max-w-1/2 max-h-full w-full h-full md:absolute md:right-0 md:top-0 flex md:items-center md:justify-center",
    imageContainer: "relative w-[80%] h-full",
    image: "w-full h-full object-cover",
    bgBottomShape:
      "absolute w-full h-[100px] bg-neutral-variant-50 rounded-[50%] -bottom-[11%] left-0 z-30",
  },
});

export type BannerVariants = VariantProps<typeof banner>;

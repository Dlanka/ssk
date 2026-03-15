import { createTV } from "tailwind-variants";

export const tv = createTV({
  twMergeConfig: {
    classGroups: {
      "font-size": [
        "text-xs",
        "text-sm",
        "text-base",
        "text-lg",
        "text-xl",
        "text-2xl",
        "text-3xl",
        "text-4xl",
        "text-5xl",
        "text-6xl",
        "text-7xl",
        "text-8xl",
        "text-9xl",
      ],
    },
  },
});

export { type VariantProps } from "tailwind-variants";

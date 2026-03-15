"use client";

import { Loader2 } from "lucide-react";
import { tv, type VariantProps } from "tailwind-variants";

const spinner = tv({
  base: "animate-spin ",
  variants: {
    color: {
      primary: "text-primary-500",
    },
    size: {
      "size-16": "size-4",
      "size-20": "size-5",
      "size-24": "size-6",
      "size-32": "size-8",
    },
  },
  defaultVariants: {
    color: "primary",
    size: "size-24",
  },
});

type SpinnerVariants = VariantProps<typeof spinner>;

const Spinner = ({ size }: SpinnerVariants) => {
  return <Loader2 className={spinner({ size })} />;
};

export default Spinner;

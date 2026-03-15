"use client";

import React from "react";
import { tv, VariantProps } from "tailwind-variants";

const divider = tv({
  base: " w-full border-b border-solid border-neutral-variant-300",
  variants: {
    spaceY: {
      "0": "my-0",
      "4": "my-1",
      "8": "my-2",
      "12": "my-3",
      "16": "my-4",
      "20": "my-5",
      "24": "my-6",
      "28": "my-7",
      "32": "my-8",
      "36": "my-9",
      "40": "my-10",
      "44": "my-11",
      "48": "my-12",
      "52": "my-13",
      "56": "my-14",
      "60": "my-15",
    },
  },

  defaultVariants: {
    spaceY: "16",
  },
});

type DividerProps = VariantProps<typeof divider>;

const Divider = ({ spaceY }: DividerProps) => {
  return <div className={divider({ spaceY })}></div>;
};

export default Divider;

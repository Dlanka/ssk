"use client";

import React from "react";
import { chipItem, ChipItemVariants } from "./chip-item.tv";
import { cn } from "tailwind-variants";

interface ChipItemProps extends ChipItemVariants {
  children: React.ReactNode;
  className?: string;
}

const ChipItem: React.FC<ChipItemProps> = ({
  children,
  size,
  variant,
  className,
}) => {
  return (
    <span className={cn(chipItem({ size, variant }), className)}>
      {children}
    </span>
  );
};

export default ChipItem;

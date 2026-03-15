"use client";

import React from "react";
import Skeleton from "./index";
import { cn } from "tailwind-variants";

export interface TextSkeletonProps {
  /**
   * Number of lines to display
   * @default 1
   */
  lines?: number;
  /**
   * Width of each line (can be different for each line)
   * If a single value is provided, all lines use the same width
   * If an array is provided, each line uses the corresponding width
   */
  width?: string | string[];
  /**
   * Height of each line
   * @default "h-4"
   */
  height?: string;
  /**
   * Gap between lines
   * @default "gap-2"
   */
  gap?: string;
  /**
   * Custom className
   */
  className?: string;
  /**
   * Whether to show the skeleton
   * @default true
   */
  show?: boolean;
}

/**
 * TextSkeleton Component
 *
 * Displays multiple lines of text skeleton placeholders.
 * Useful for loading text content like paragraphs, titles, etc.
 *
 * @example
 * ```tsx
 * <TextSkeleton lines={3} />
 * <TextSkeleton lines={2} width={["full", "2/3"]} />
 * ```
 */
const TextSkeleton: React.FC<TextSkeletonProps> = ({
  lines = 1,
  width = "full",
  height = "h-4",
  gap = "gap-2",
  className,
  show = true,
}) => {
  if (!show) return null;

  const widths = Array.isArray(width) ? width : Array(lines).fill(width);

  return (
    <div className={cn("flex flex-col", gap, className)} role="status" aria-label="Loading text...">
      {Array.from({ length: lines }).map((_, index) => (
        <Skeleton
          key={index}
          variant="text"
          height={height}
          width={widths[index] || width}
          show={show}
        />
      ))}
    </div>
  );
};

export default TextSkeleton;

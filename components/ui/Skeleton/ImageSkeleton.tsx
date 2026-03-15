"use client";

import React from "react";
import Skeleton from "./index";
import { cn } from "tailwind-variants";

export interface ImageSkeletonProps {
  /**
   * Aspect ratio of the image (e.g., "16/9", "4/3", "1/1")
   */
  aspectRatio?: string;
  /**
   * Width of the image skeleton
   */
  width?: string | number;
  /**
   * Height of the image skeleton (overrides aspectRatio if provided)
   */
  height?: string | number;
  /**
   * Whether to use rounded corners
   * @default false
   */
  rounded?: boolean;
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
 * ImageSkeleton Component
 *
 * Displays a skeleton placeholder for images.
 * Supports aspect ratios and custom dimensions.
 *
 * @example
 * ```tsx
 * <ImageSkeleton aspectRatio="16/9" />
 * <ImageSkeleton width="w-full" height="h-48" rounded />
 * ```
 */
const ImageSkeleton: React.FC<ImageSkeletonProps> = ({
  aspectRatio,
  width = "w-full",
  height,
  rounded = false,
  className,
  show = true,
}) => {
  if (!show) return null;

  const style: React.CSSProperties = {};
  if (aspectRatio && !height) {
    style.aspectRatio = aspectRatio;
  }

  return (
    <Skeleton
      variant={rounded ? "rounded" : "rectangular"}
      width={typeof width === "string" && (width.includes("/") || ["full", "auto"].includes(width))
        ? (width as "full" | "auto" | "1/2" | "1/3" | "2/3" | "1/4" | "3/4")
        : width
      }
      height={height}
      className={cn(className)}
      style={style}
      show={show}
      role="status"
      aria-label="Loading image..."
    />
  );
};

export default ImageSkeleton;

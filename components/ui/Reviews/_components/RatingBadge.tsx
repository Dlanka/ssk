"use client";

import React from "react";
import StarRating from "./StarRating";
import { ratingBadge, RatingBadgeVariants } from "./rating-badge.tv";

interface RatingBadgeProps extends RatingBadgeVariants {
  rating: number; // 0-5
  showStars?: boolean;
  className?: string;
}

const RatingBadge = ({
  rating,
  showStars = true,
  size,
  className,
}: RatingBadgeProps) => {
  const styles = ratingBadge({ size });

  return (
    <div className={styles.container({ className })}>
      <div className="border-2 border-yellow-600 px-3 py-2 flex items-center justify-center w-10 h-9 bg-white">
        <span className="text-sm font-semibold text-yellow-700">
          {rating.toFixed(1)}
        </span>
      </div>
      {showStars && (
        <div className={styles.stars()}>
          <StarRating rating={rating} size={size} />
        </div>
      )}
    </div>
  );
};

export default RatingBadge;

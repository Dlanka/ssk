"use client";

import React from "react";
import Icon from "@/components/ui/Icon";
import { starRating, StarRatingVariants } from "./star-rating.tv";

interface StarRatingProps extends StarRatingVariants {
  rating: number; // 0-5
  className?: string;
}

const StarRating = ({ rating, size, className }: StarRatingProps) => {
  const styles = starRating({ size });
  const filledStars = Math.floor(rating);
  const hasHalfStar = rating % 1 >= 0.5;

  return (
    <div className={styles.container({ className })}>
      {[1, 2, 3, 4, 5].map((star) => {
        if (star <= filledStars) {
          return (
            <Icon
              key={star}
              name="star"
              className={`${styles.star()} ${styles.starFilled()}`}
            />
          );
        } else if (star === filledStars + 1 && hasHalfStar) {
          return (
            <Icon
              key={star}
              name="star"
              className={`${styles.star()} ${styles.starFilled()}`}
            />
          );
        } else {
          return (
            <Icon
              key={star}
              name="star"
              className={`${styles.star()} ${styles.starEmpty()}`}
            />
          );
        }
      })}
    </div>
  );
};

export default StarRating;

"use client";

import React from "react";
import Icon from "@/components/ui/Icon";
import { ratingBar, RatingBarVariants } from "./rating-bar.tv";

interface RatingBarProps extends RatingBarVariants {
  rating: 1 | 2 | 3 | 4 | 5;
  percentage: number; // 0-100
  className?: string;
}

const RatingBar = ({ rating, percentage, size, className }: RatingBarProps) => {
  const styles = ratingBar({ size });

  return (
    <div className={styles.container({ className })}>
      <div className={styles.label()}>
        <span className={styles.number()}>{rating}</span>
        <Icon name="star" size={20} className={styles.star()} />
      </div>
      <div className={styles.barContainer()}>
        <div className={styles.barFill()} style={{ width: `${percentage}%` }} />
      </div>
      <span className={styles.percentage()}>{percentage}%</span>
    </div>
  );
};

export default RatingBar;

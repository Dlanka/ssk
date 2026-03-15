"use client";

import React from "react";
import { reviewCard, ReviewCardVariants } from "./review-card.tv";

interface ReviewCardProps extends ReviewCardVariants {
  children: React.ReactNode;
  className?: string;
}

const ReviewCard = ({
  children,
  variant,
  className,
  rounded,
}: ReviewCardProps) => {
  return (
    <div className={reviewCard({ variant, rounded, className })}>
      {children}
    </div>
  );
};

export default ReviewCard;

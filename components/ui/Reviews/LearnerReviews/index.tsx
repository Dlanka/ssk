"use client";

import React from "react";
import ReviewCard from "../_components/ReviewCard";
import SectionHeader from "../_components/SectionHeader";
import RatingBadge from "../_components/RatingBadge";
import RatingDistribution from "./RatingDistribution";
import { learnerReviews } from "./learner-reviews.tv";

interface RatingDistributionData {
  five: number; // percentage 0-100
  four: number;
  three: number;
  two: number;
  one: number;
}

interface LearnerReviewsProps {
  overallRating: number;
  totalReviews: number;
  ratingDistribution: RatingDistributionData;
  className?: string;
}

const LearnerReviews = ({
  overallRating,
  totalReviews,
  ratingDistribution,
  className,
}: LearnerReviewsProps) => {
  const styles = learnerReviews();

  return (
    <div className={styles.container({ className })}>
      <ReviewCard rounded="2xl" className="py-6">
        <div className={styles.header()}>
          <SectionHeader
            title="Learner Reviews"
            subtitle={`${totalReviews} Reviews`}
            size="lg"
          />
          <div className={styles.ratingBadge()}>
            <RatingBadge rating={overallRating} showStars={true} size="lg" />
          </div>
        </div>
        <RatingDistribution distribution={ratingDistribution} />
      </ReviewCard>
    </div>
  );
};

export default LearnerReviews;

"use client";

import React from "react";
import RatingBar from "../_components/RatingBar";
import { ratingDistribution } from "./rating-distribution.tv";

interface RatingDistributionProps {
  distribution: {
    five: number; // percentage 0-100
    four: number;
    three: number;
    two: number;
    one: number;
  };
  className?: string;
}

const RatingDistribution = ({
  distribution,
  className,
}: RatingDistributionProps) => {
  const styles = ratingDistribution();

  return (
    <div className={styles.container({ className })}>
      <RatingBar rating={5} percentage={distribution.five} size="md" />
      <RatingBar rating={4} percentage={distribution.four} size="md" />
      <RatingBar rating={3} percentage={distribution.three} size="md" />
      <RatingBar rating={2} percentage={distribution.two} size="md" />
      <RatingBar rating={1} percentage={distribution.one} size="md" />
    </div>
  );
};

export default RatingDistribution;

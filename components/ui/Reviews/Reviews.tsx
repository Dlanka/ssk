"use client";

import React from "react";
import LearnerReviews from "./LearnerReviews";
import AddReview from "./AddReview";
import ReviewItemsList, { Review } from "./ReviewItemsList";
import ViewMoreButton from "./_components/ViewMoreButton";
import { reviews } from "./reviews.tv";

interface User {
  id: string;
  name: string;
  avatar: string;
}

interface RatingDistribution {
  five: number; // percentage 0-100
  four: number;
  three: number;
  two: number;
  one: number;
}

interface ReviewsProps {
  reviews: Review[];
  overallRating: number;
  totalReviews: number;
  ratingDistribution: RatingDistribution;
  currentUser?: User;
  onAddReview?: (text: string) => void;
  onEditReview?: (reviewId: string, text: string) => void;
  onDeleteReview?: (reviewId: string) => void;
  onViewMore?: () => void;
  showViewMore?: boolean;
  isLoading?: boolean;
  className?: string;
}

const Reviews = ({
  reviews: reviewItems,
  overallRating,
  totalReviews,
  ratingDistribution,
  currentUser,
  onAddReview,
  onEditReview,
  onDeleteReview,
  onViewMore,
  showViewMore = false,
  isLoading = false,
  className,
}: ReviewsProps) => {
  const styles = reviews();

  const handleEdit = (reviewId: string) => {
    // For now, just call the callback - in a real app, you'd open an edit modal
    const review = reviewItems.find((r) => r.id === reviewId);
    if (review && onEditReview) {
      onEditReview(reviewId, review.text);
    }
  };

  const handleDelete = (reviewId: string) => {
    if (onDeleteReview) {
      onDeleteReview(reviewId);
    }
  };

  return (
    <section className={styles.container({ className })}>
      <h2 className={styles.title()}>Reviews</h2>

      <div className={styles.sections()}>
        {/* Learner Reviews Section */}
        <LearnerReviews
          overallRating={overallRating}
          totalReviews={totalReviews}
          ratingDistribution={ratingDistribution}
        />

        <div className="flex flex-col gap-3">
          {/* Add Review Section */}
          {currentUser && onAddReview && (
            <AddReview
              currentUser={currentUser}
              onSubmit={onAddReview}
              isLoading={isLoading}
            />
          )}

          {/* Review Items List */}
          <ReviewItemsList
            reviews={reviewItems}
            currentUserId={currentUser?.id}
            onEdit={onEditReview ? handleEdit : undefined}
            onDelete={onDeleteReview ? handleDelete : undefined}
          />
        </div>
      </div>

      {/* View More Button */}
      {showViewMore && onViewMore && (
        <div className={styles.viewMoreContainer()}>
          <div className="w-full max-w-[148px]">
            <ViewMoreButton
              onClick={onViewMore}
              isLoading={isLoading}
              className="w-full"
            />
          </div>
        </div>
      )}
    </section>
  );
};

export default Reviews;

"use client";

import React from "react";
import ReviewItem from "./ReviewItem";
import { reviewItemsList } from "./review-items-list.tv";

export interface Review {
  id: string;
  userId: string;
  userName: string;
  userAvatar: string;
  rating: number; // 1-5
  text: string;
  createdAt: string;
}

interface ReviewItemsListProps {
  reviews: Review[];
  currentUserId?: string;
  onEdit?: (reviewId: string) => void;
  onDelete?: (reviewId: string) => void;
  className?: string;
}

const ReviewItemsList = ({
  reviews,
  currentUserId,
  onEdit,
  onDelete,
  className,
}: ReviewItemsListProps) => {
  const styles = reviewItemsList();

  if (reviews.length === 0) {
    return (
      <div className={styles.container({ className })}>
        <div className={styles.emptyState()}>
          <p className={styles.emptyStateText()}>
            No reviews yet. Be the first to review this course!
          </p>
        </div>
      </div>
    );
  }

  const sortedReviews = [...reviews].sort((a, b) => {
    const aIsOwn = a.userId === currentUserId;
    const bIsOwn = b.userId === currentUserId;
    if (aIsOwn && !bIsOwn) return -1;
    if (!aIsOwn && bIsOwn) return 1;
    return 0;
  });

  return (
    <div className={styles.container({ className })}>
      {sortedReviews.map((review) => (
        <ReviewItem
          key={review.id}
          {...review}
          isOwnReview={review.userId === currentUserId}
          onEdit={onEdit}
          onDelete={onDelete}
        />
      ))}
    </div>
  );
};

export default ReviewItemsList;

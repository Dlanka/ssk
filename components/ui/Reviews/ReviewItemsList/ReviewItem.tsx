"use client";

import React from "react";
import { format } from "date-fns";
import ReviewCard from "../_components/ReviewCard";
import StarRating from "../_components/StarRating";
import UserInfo from "../_components/UserInfo";
import Icon from "@/components/ui/Icon";
import { reviewItem } from "./review-item.tv";
import { cn } from "tailwind-variants";

interface ReviewItemProps {
  id: string;
  userId: string;
  userName: string;
  userAvatar: string;
  rating: number; // 1-5
  text: string;
  createdAt: string;
  isOwnReview?: boolean;
  onEdit?: (reviewId: string) => void;
  onDelete?: (reviewId: string) => void;
  className?: string;
}

const ReviewItem = ({
  id,
  userName,
  userAvatar,
  rating,
  text,
  createdAt,
  isOwnReview = false,
  onEdit,
  onDelete,
  className,
}: ReviewItemProps) => {
  const styles = reviewItem();

  // Format date: "22 Jan, 2026 11:07AM"
  const formatDate = (dateString: string) => {
    return format(new Date(dateString), "d MMM, yyyy h:mma");
  };

  return (
    <ReviewCard className={cn("", className)}>
      <div className={styles.container()}>
        <div className="flex items-center gap-2 justify-between ">
          {/* Star Rating */}
          <div className={styles.rating()}>
            <StarRating rating={rating} size="md" />
          </div>

          {/* Action buttons (top-right, only for own reviews) */}
          {isOwnReview && (
            <div
              className={cn(
                styles.actions(),
                "group-hover:opacity-100 opacity-0 transition-opacity duration-300"
              )}
            >
              {onEdit && (
                <button
                  onClick={() => onEdit(id)}
                  className={styles.actionButton()}
                  aria-label="Edit review"
                >
                  <Icon name="pencil" className="w-5 h-5" />
                </button>
              )}
              {onDelete && (
                <button
                  onClick={() => onDelete(id)}
                  className={styles.actionButton()}
                  aria-label="Delete review"
                >
                  <Icon name="trash" className="w-5 h-5" />
                </button>
              )}
            </div>
          )}
        </div>

        {/* Review Text */}
        <p className={styles.text()}>{text}</p>

        {/* Reviewer Info */}
        <div className={styles.userInfo()}>
          <UserInfo
            avatar={userAvatar}
            name={userName}
            date={formatDate(createdAt)}
          />
        </div>
      </div>
    </ReviewCard>
  );
};

export default ReviewItem;

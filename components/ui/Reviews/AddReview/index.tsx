"use client";

import React from "react";
import ReviewCard from "../_components/ReviewCard";
import SectionHeader from "../_components/SectionHeader";
import ReviewInput from "./ReviewInput";
import { addReview } from "./add-review.tv";

interface User {
  id: string;
  name: string;
  avatar: string;
}

interface AddReviewProps {
  currentUser?: User;
  onSubmit: (text: string) => void;
  isLoading?: boolean;
  className?: string;
}

const AddReview = ({
  currentUser,
  onSubmit,
  isLoading = false,
  className,
}: AddReviewProps) => {
  const styles = addReview();

  return (
    <div className={styles.container({ className })}>
      <ReviewCard>
        <SectionHeader title="Add Review" size="md" />
        <div className="mt-2">
          <ReviewInput
            currentUserAvatar={currentUser?.avatar}
            onSubmit={onSubmit}
            isLoading={isLoading}
          />
        </div>
      </ReviewCard>
    </div>
  );
};

export default AddReview;

"use client";

import React, { useState } from "react";
import Avatar from "@/components/ui/Avatar";
import InputField from "@/components/ui/Form/InputField";
import Icon from "@/components/ui/Icon";
import { reviewInput } from "./review-input.tv";

interface ReviewInputProps {
  currentUserAvatar?: string;
  onSubmit: (text: string) => void;
  isLoading?: boolean;
  placeholder?: string;
  className?: string;
}

const ReviewInput = ({
  currentUserAvatar = "/images/default-avatar.png",
  onSubmit,
  isLoading = false,
  placeholder = "Ask anything",
  className,
}: ReviewInputProps) => {
  const [text, setText] = useState("");
  const styles = reviewInput();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (text.trim() && !isLoading) {
      onSubmit(text.trim());
      setText("");
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSubmit(e);
    }
  };

  return (
    <form onSubmit={handleSubmit} className={styles.container({ className })}>
      <div className={styles.avatar()}>
        <Avatar src={currentUserAvatar} size="36" rounded="full" />
      </div>
      <div className="flex flex-1 gap-2 items-center">
        <div className={styles.inputContainer()}>
          <InputField
            type="text"
            value={text}
            onChange={(e) => setText(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder={placeholder}
            disabled={isLoading}
            className={styles.input()}
          />
        </div>
        <button
          type="submit"
          disabled={!text.trim() || isLoading}
          className={styles.sendButton()}
          aria-label="Send review"
        >
          <Icon name="send-horizonal" className="w-6 h-6" />
        </button>
      </div>
    </form>
  );
};

export default ReviewInput;

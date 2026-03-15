"use client";

import React from "react";
import BaseModal from "@/components/ui/BaseModal";
import { IconButton, LinkWithIcon } from "@/components/ui";
import { cn } from "tailwind-variants";

interface CreateQuizModalHeaderProps {
  onPreview: () => void;
  onSettingsClick: () => void;
  isSettingsOpen?: boolean;
  rightActionsClassName?: string;
}

export function CreateQuizModalHeader({
  onPreview,
  onSettingsClick,
  isSettingsOpen,
  rightActionsClassName,
}: CreateQuizModalHeaderProps) {
  const title = (
    <div className="flex items-start gap-2">
      <div className="flex items-center gap-4">
        <span>Create Quiz</span>
        <IconButton
          name="settings"
          label="Quiz settings"
          onClick={onSettingsClick}
          className={cn(isSettingsOpen && "bg-primary-100 text-primary-600")}
        />
      </div>
    </div>
  );

  const rightActions = (
    <div
      className={cn(
        "flex items-center justify-end gap-2 mt-7",
        rightActionsClassName
      )}
    >
      <LinkWithIcon
        label="Preview"
        icon="eye"
        onClick={onPreview}
        type="button"
      />
    </div>
  );

  return (
    <BaseModal.Header
      title={title}
      rightActions={rightActions}
      rightActionsClassName={rightActionsClassName}
    />
  );
}

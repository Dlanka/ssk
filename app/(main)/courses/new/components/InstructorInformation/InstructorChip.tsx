"use client";

import React from "react";
import { Avatar, IconButton } from "@/components/ui";

export interface InstructorChipProps {
  id: string;
  name: string;
  role: string;
  avatarUrl?: string | null;
  isPrimary?: boolean;
  onMarkPrimary: () => void;
  onRemove: () => void;
}

export function InstructorChip({
  name,
  role,
  avatarUrl,
  isPrimary,
  onMarkPrimary,
  onRemove,
}: InstructorChipProps) {
  return (
    <div
      className={`flex w-full min-w-0 max-w-[350px] items-center justify-between gap-2.5 rounded-lg border p-2.5 ${
        isPrimary
          ? "border-primary-400 bg-primary-50"
          : "border-neutral-variant-200 bg-white"
      }`}
    >
      <div className="flex min-w-0 flex-1 items-center gap-2.5">
        <div className="h-9 w-9 shrink-0 overflow-hidden rounded-full">
          <Avatar
            src={avatarUrl ?? "/images/avatar-placeholder.png"}
            rounded="full"
            size="36"
          />
        </div>
        <div className="flex min-w-0 flex-col">
          <span className="truncate text-sm font-semibold leading-5 text-black">
            {name}
          </span>
          <span className="truncate text-[10px] font-medium leading-normal text-black">
            {role}
          </span>
        </div>
      </div>
      <div className="flex shrink-0 items-center gap-2.5">
        <button
          type="button"
          onClick={onMarkPrimary}
          className={
            isPrimary
              ? "cursor-pointer text-xs font-semibold leading-4 text-primary-500 "
              : "cursor-pointer text-xs font-semibold leading-4 text-neutral-400 hover:text-neutral-600"
          }
        >
          Mark as <span className="font-semibold">Primary</span>
        </button>
        <IconButton
          name="trash"
          label={`Remove ${name}`}
          size="sm"
          onClick={onRemove}
          className="shrink-0 text-neutral-400 hover:text-neutral-600"
        />
      </div>
    </div>
  );
}

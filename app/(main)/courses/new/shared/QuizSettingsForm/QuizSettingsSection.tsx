"use client";

import React from "react";
import Icon from "@/components/ui/Icon";
import type { IconName } from "@/utils/icons";
import { cn } from "tailwind-variants";

interface QuizSettingsSectionProps {
  title: string;
  icon: IconName;
  children: React.ReactNode;
  /** Optional class for the content wrapper (e.g. "grid grid-cols-2 gap-4") */
  contentClassName?: string;
}

export function QuizSettingsSection({
  title,
  icon,
  children,
  contentClassName,
}: QuizSettingsSectionProps) {
  return (
    <div
      className={cn(
        "flex flex-col gap-4 pb-4 border-b border-neutral-200",
        contentClassName
      )}
    >
      <div className="flex items-center gap-2">
        <Icon name={icon} size={20} className="text-black shrink-0" />
        <span className="text-base font-medium text-black">{title}</span>
      </div>
      <div className={cn(contentClassName ?? "flex flex-col gap-3")}>
        {children}
      </div>
    </div>
  );
}

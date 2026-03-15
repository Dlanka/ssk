"use client";

import React from "react";
import Icon from "@/components/ui/Icon";
import type { IconName } from "@/utils/icons";
import { sectionWithHeader } from "./section-with-header.tv";
import { cn } from "tailwind-variants";

export interface SectionWithHeaderProps {
  /** Lucide icon name from @/utils/icons. When omitted, the icon is hidden. */
  iconName?: IconName;
  /** Section title shown next to the icon. */
  title: string;
  /** Optional hint or subtitle text shown below the title (e.g. instructions). */
  subtitle?: string;
  /** Content below the header (e.g. form fields, rich text editor). */
  children: React.ReactNode;
  className?: string;
}

const SectionWithHeader: React.FC<SectionWithHeaderProps> = ({
  iconName,
  title,
  subtitle,
  children,
  className,
}) => {
  const slots = sectionWithHeader();

  return (
    <section className={cn(slots.root(), className)}>
      <div className={slots.header()}>
        <div className={slots.headerRow()}>
          {iconName != null && (
            <span className={slots.icon()} aria-hidden>
              <Icon name={iconName} size={24} strokeWidth={1.5} />
            </span>
          )}
          <h2 className={slots.title()}>{title}</h2>
        </div>
        {subtitle != null && subtitle !== "" && (
          <p className={slots.subtitle()}>{subtitle}</p>
        )}
      </div>
      <div className={slots.body()}>{children}</div>
    </section>
  );
};

export default SectionWithHeader;

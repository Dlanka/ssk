"use client";

import React from "react";
import { useRouter } from "next/navigation";
import Icon from "@/components/ui/Icon";
import { innerPageHeader } from "./inner-page-header.tv";
import { cn } from "tailwind-variants";

interface InnerPageHeaderProps {
  /** Optional title text displayed next to the back button */
  title?: string;
  /** Optional callback function for back button. If not provided, uses router.back() */
  onBack?: () => void;
  /** Optional React node(s) to render in the right-side actions area */
  actions?: React.ReactNode;
  /** Page content to render below the header */
  children: React.ReactNode;
  /** Optional additional className for the root element */
  className?: string;
  rootClassName?: string;
}

/**
 * InnerPageHeader Component
 *
 * A reusable inner page header/layout component that provides:
 * - Back button on the left (with router.back() fallback)
 * - Optional title text next to the back button
 * - Optional actions slot on the right side
 * - Children content area below the header
 *
 * @example
 * ```tsx
 * <InnerPageHeader
 *   title="Dashboard"
 *   actions={<Button label="Manage" />}
 * >
 *   <div>Page content here</div>
 * </InnerPageHeader>
 * ```
 */
const InnerPageHeader: React.FC<InnerPageHeaderProps> = ({
  title,
  onBack,
  actions,
  children,
  className,
  rootClassName,
}) => {
  const router = useRouter();
  const styles = innerPageHeader({
    hasTitle: !!title,
    hasActions: !!actions,
  });

  const handleBack = () => {
    if (onBack) {
      onBack();
    } else {
      router.back();
    }
  };

  return (
    <div className={cn("flex flex-col", className)}>
      {/* Header */}
      <header className={styles.root({ className: rootClassName })}>
        {/* Left Block: Back Button + Title */}
        <div className={styles.leftBlock()}>
          <button
            type="button"
            onClick={handleBack}
            className={styles.backButton()}
            aria-label={title ? `Go back to ${title}` : "Go back"}
          >
            <Icon name="chevron-left" className={styles.backIcon()} />
          </button>
          {title && <h1 className={styles.title()}>{title}</h1>}
        </div>

        {/* Right Block: Actions */}
        {actions && <div className={styles.rightBlock()}>{actions}</div>}
      </header>

      {/* Content Area */}
      <div className={styles.content()}>{children}</div>
    </div>
  );
};

export default InnerPageHeader;

"use client";

import React from "react";
import { sectionHeader, SectionHeaderVariants } from "./section-header.tv";

interface SectionHeaderProps extends SectionHeaderVariants {
  title: string;
  subtitle?: string;
  action?: React.ReactNode;
  className?: string;
}

const SectionHeader = ({
  title,
  subtitle,
  action,
  size,
  className,
}: SectionHeaderProps) => {
  const styles = sectionHeader({ size });

  return (
    <div className={styles.container({ className })}>
      <div className={styles.left()}>
        <h3 className={styles.title()}>{title}</h3>
        {subtitle && <p className={styles.subtitle()}>{subtitle}</p>}
      </div>
      {action && <div className={styles.right()}>{action}</div>}
    </div>
  );
};

export default SectionHeader;

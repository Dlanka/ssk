"use client";

import React from "react";
import { Button } from "@/components/ui";

interface ViewMoreButtonProps {
  onClick: () => void;
  isLoading?: boolean;
  className?: string;
}

const ViewMoreButton = ({
  onClick,
  isLoading = false,
  className,
}: ViewMoreButtonProps) => {
  return (
    <Button
      label="View more"
      size="md"
      shape="rounded"
      variant="outlined"
      tone="secondary"
      onClick={onClick}
      disabled={isLoading}
      className={className}
    />
  );
};

export default ViewMoreButton;

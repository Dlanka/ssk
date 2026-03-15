"use client";

import React from "react";
import { IconName } from "@/utils/icons";
import { statusCard, StatusCardVariants } from "./status-card.tv";
import Icon from "../Icon";

interface StatusCardProps extends StatusCardVariants {
  icon: IconName;
  label: string;
  count: number | string;
  className?: string;
}

const StatusCard = ({
  icon,
  label,
  count,
  variant = "assigned",
  className,
}: StatusCardProps) => {
  const slots = statusCard({ variant });

  return (
    <div className={slots.root({ className })}>
      {/* Icon */}
      <div className={slots.icon()}>
        <Icon name={icon} size="48" strokeWidth={1} />
      </div>

      {/* Content */}
      <div className="flex-1 flex flex-col">
        {/* Label */}
        <span className={`text-base font-bold ${slots.text()}`}>{label}</span>
        {/* Count */}
        <span className={`text-4xl font-bold ${slots.text()}`}>
          {typeof count === "number"
            ? count.toString().padStart(2, "0")
            : count}
        </span>
      </div>
    </div>
  );
};

export default StatusCard;

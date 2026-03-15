"use client";

import React from "react";
import { AnimatePresence } from "motion/react";
import { card, CardVariants } from "./card.tv";
import FlipCard from "./FlipCard";
import StaticCard from "./StaticCard";
import CardCheckIcon from "./CardCheckIcon";

interface CardProps extends CardVariants {
  title: string;
  subtitle?: string;
  imageUrl?: string;
  onClick?: () => void;
  className?: string;
  canFlip?: boolean;
}

const Card: React.FC<CardProps> = ({
  title,
  subtitle,
  imageUrl,
  selected = false,
  className,
  canFlip = false,
  onClick,
}) => {
  console.log(selected);

  return (
    <div
      role={onClick ? "button" : undefined}
      aria-pressed={onClick ? selected : undefined}
      tabIndex={onClick ? 0 : undefined}
      onClick={onClick}
      className={card({ selected, className })}
    >
      {canFlip ? (
        <FlipCard
          title={title}
          subtitle={subtitle}
          imageUrl={imageUrl}
          selected={selected}
        />
      ) : (
        <StaticCard title={title} subtitle={subtitle} imageUrl={imageUrl} />
      )}

      <AnimatePresence mode="wait">
        {selected && <CardCheckIcon key="check-icon" />}
      </AnimatePresence>
    </div>
  );
};

export default Card;

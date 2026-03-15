"use client";

import React from "react";
import { motion } from "motion/react";
import { CardSideProps } from "./types";
import CardFront from "./CardFront";
import CardBack from "./CardBack";

interface FlipCardProps extends CardSideProps {
  selected: boolean;
}

const FlipCard: React.FC<FlipCardProps> = ({
  title,
  subtitle,
  imageUrl,
  selected,
}) => (
  <div
    className="relative min-h-[230px] w-full"
    style={{ perspective: "1000px" }}
  >
    <motion.div
      className="relative h-full w-full"
      style={{ transformStyle: "preserve-3d" }}
      animate={{
        rotateY: selected ? 180 : 0,
      }}
      transition={{
        duration: 0.5,
        ease: [0.4, 0, 0.2, 1],
      }}
    >
      <CardFront title={title} imageUrl={imageUrl} />
      <CardBack title={title} subtitle={subtitle} />
    </motion.div>
  </div>
);

export default FlipCard;

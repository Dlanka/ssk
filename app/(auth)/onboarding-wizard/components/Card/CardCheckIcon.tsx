"use client";

import React from "react";
import { motion } from "motion/react";
import Icon from "@/components/ui/Icon";

const CardCheckIcon: React.FC = () => (
  <motion.div
    className="absolute flex justify-center items-center right-4 top-4 rounded-full size-6 bg-primary-500 text-white"
    aria-hidden
    initial={{ scale: 0, opacity: 0 }}
    animate={{ scale: 1, opacity: 1 }}
    exit={{ scale: 0, opacity: 0 }}
    transition={{
      duration: 0.3,
      ease: [0.4, 0, 0.2, 1],
      type: "spring",
      stiffness: 200,
      damping: 15,
    }}
  >
    <Icon name="check" />
  </motion.div>
);

export default CardCheckIcon;

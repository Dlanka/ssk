"use client";

import React from "react";
import { CardSideProps } from "./types";

const CardBack: React.FC<CardSideProps> = ({ title, subtitle }) => (
  <div
    className="absolute inset-0 flex-1 h-full justify-center flex items-center flex-col text-center"
    style={{
      backfaceVisibility: "hidden",
      WebkitBackfaceVisibility: "hidden",
      transform: "rotateY(180deg)",
    }}
  >
    <div className="text-xl font-bold text-primary-950 leading-8">{title}</div>
    {subtitle && (
      <div className="text-sm mt-2 text-primary-950 leading-5 line-clamp-2">
        {subtitle}
      </div>
    )}
  </div>
);

export default CardBack;

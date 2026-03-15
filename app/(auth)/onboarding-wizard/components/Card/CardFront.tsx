"use client";

import React from "react";
import Image from "next/image";
import { CardSideProps } from "./types";

const CardFront: React.FC<CardSideProps> = ({ title, imageUrl = "" }) => (
  <div
    className="absolute inset-0 gap-4 flex flex-col justify-center items-center"
    style={{
      backfaceVisibility: "hidden",
      WebkitBackfaceVisibility: "hidden",
      transform: "rotateY(0deg)",
    }}
  >
    <div className="relative w-[120px] h-[120px]">
      {imageUrl.length > 0 ? (
        <Image
          //src="/images/pages/onboarding/card-1.png"
          src={imageUrl}
          alt=""
          fill
          className="object-cover"
        />
      ) : null}
    </div>
    <div className="text-xl font-bold text-primary-950 leading-8 text-center">
      {title}
    </div>
  </div>
);

export default CardFront;

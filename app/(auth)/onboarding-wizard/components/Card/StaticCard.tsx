"use client";

import React from "react";
import { CardSideProps } from "./types";
import Image from "next/image";

const StaticCard: React.FC<CardSideProps> = ({
  title,
  subtitle,
  imageUrl = "",
}) => {
  const url = imageUrl ?? "";
  return (
    <div className="flex flex-col gap-4">
      <div className="flex justify-center items-center">
        <div className="relative w-[120px] h-[120px]">
          {url.length > 0 ? (
            <Image src={url} alt="" fill className="object-cover" />
          ) : // <Image src={imageUrl} alt="" fill className="object-cover" />
          null}
        </div>
      </div>
      <div className="flex-1 flex items-center flex-col text-center">
        <div className="text-xl font-bold text-primary-950 leading-8">
          {title}
        </div>
        {subtitle && (
          <div className="text-sm mt-1 text-primary-950 leading-relaxed line-clamp-2">
            {subtitle}
          </div>
        )}
      </div>
    </div>
  );
};

export default StaticCard;

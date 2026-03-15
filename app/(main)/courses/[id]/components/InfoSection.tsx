"use client";

import React from "react";
import Icon from "@/components/ui/Icon";
import { IconName } from "@/utils/icons";
import { cn } from "tailwind-variants";
import { Divider } from "@/components/ui";

interface InfoItem {
  icon: IconName;
  label: string;
  value: string | number;
}

interface InfoSectionProps {
  title: string;
  items: InfoItem[];
  className?: string;
}

const InfoSection: React.FC<InfoSectionProps> = ({
  title,
  items,
  className,
}) => {
  if (!items || items.length === 0) {
    return null;
  }

  return (
    <section className={cn("w-full", className || "")}>
      {/* Section Title */}
      <h2 className="text-xl md:text-2xl font-bold text-primary-900 mb-4 md:mb-6">
        {title}
      </h2>

      {/* Items List */}
      <div className="space-y-4">
        {items.map((item, index) => {
          if (String(item.value).trim() === "") {
            return null;
          }

          return (
            <div
              key={index}
              className="flex flex-row items-center gap-2 sm:gap-4"
            >
              {/* Icon and Label - 40% Width on Desktop, Full Width on Mobile */}
              <div className="flex items-center gap-3 w-1/2 md:w-[40%] shrink-0">
                <div className="shrink-0">
                  <Icon
                    name={item.icon}
                    size={20}
                    className="text-primary-950"
                    strokeWidth={1}
                  />
                </div>
                <span className="text-sm font-semibold md:font-normal md:text-base text-primary-950 ">
                  {item.label}
                </span>
              </div>

              {/* Value - Separate */}
              <div className="flex-1 md:flex-1 pl-8 sm:pl-0">
                <span className="flex text-sm md:text-base text-primary-950 line-clamp-2 whitespace-nowrap">
                  {item.value}
                </span>
              </div>
            </div>
          );
        })}
      </div>

      <Divider spaceY="40" />
    </section>
  );
};

export default InfoSection;

"use client";

import React from "react";
import { Circle } from "lucide-react";

export type DeliveryOwnershipType = "organization" | "instructor-led";

export interface DeliveryOwnershipTypeCardProps {
  type: DeliveryOwnershipType;
  title: string;
  description: string;
  selected: boolean;
  onSelect: () => void;
}

export function DeliveryOwnershipTypeCard({
  type,
  title,
  description,
  selected,
  onSelect,
}: DeliveryOwnershipTypeCardProps) {
  return (
    <button
      type="button"
      onClick={onSelect}
      className={[
        "flex w-full items-center gap-4 rounded-xl border px-6 py-3.5 text-left transition-colors cursor-pointer",
        selected
          ? "border-primary-400 bg-primary-50"
          : "border-primary-200 bg-white hover:border-primary-300",
      ].join(" ")}
      aria-pressed={selected}
      aria-label={`${title}: ${description}`}
    >
      <span className="flex h-[29px] w-[30px] shrink-0 items-center justify-center">
        {selected ? (
          <span className="flex h-7 w-7 items-center justify-center rounded-full bg-white border-2 border-primary-600 p-0.5">
            <span className="h-3 w-3 rounded-full bg-primary-600" />
          </span>
        ) : (
          <Circle
            className="h-[29px] w-[29px] shrink-0 text-black"
            strokeWidth={2}
          />
        )}
      </span>
      <div className="flex flex-col ">
        <span
          className={
            selected
              ? "text-lg font-semibold leading-9 text-primary-900"
              : "text-lg font-semibold leading-9 text-black"
          }
        >
          {title}
        </span>
        <span className="text-xs font-normal leading-4 text-neutral-500">
          {description}
        </span>
      </div>
    </button>
  );
}

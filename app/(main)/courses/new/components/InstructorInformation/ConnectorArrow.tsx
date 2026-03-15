"use client";

import React from "react";

const VIEWBOX_HEIGHT = 238;

/** Wedge connector: narrow vertical left edge (card top → card center), horizontal top, full-height right, diagonal bottom. */
export interface ConnectorArrowProps {
  /** When true, wedge aligns to top card (organization); when false, to bottom card (instructor-led). */
  fromOrganizationSelected?: boolean;
  /** Top of the left vertical segment as % of connector height (0–100). Aligns to selected card top. */
  topYPercent?: number;
  /** Bottom of the left vertical segment as % of connector height (0–100). Aligns to selected card center. */
  centerYPercent?: number;
  className?: string;
}

export function ConnectorArrow({
  fromOrganizationSelected = true,
  topYPercent = 0,
  centerYPercent = 25,
  className,
}: ConnectorArrowProps) {
  const topY = Math.max(
    0,
    Math.min(VIEWBOX_HEIGHT, (VIEWBOX_HEIGHT * topYPercent) / 100)
  );
  const centerY = Math.max(
    topY,
    Math.min(VIEWBOX_HEIGHT, (VIEWBOX_HEIGHT * centerYPercent) / 100)
  );

  return (
    <div
      className={`flex w-12 shrink-0 self-stretch ${className ?? ""}`}
      aria-hidden
    >
      <svg
        viewBox={`0 0 47 ${VIEWBOX_HEIGHT}`}
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={`h-full w-full min-w-[47px] ${fromOrganizationSelected ? "" : "scale-y-[-1]"}`}
        preserveAspectRatio="none"
      >
        <defs>
          <linearGradient
            id="connector-arrow-gradient"
            x1="0"
            y1="0"
            x2="1"
            y2="0"
            gradientUnits="objectBoundingBox"
          >
            <stop offset="0%" stopColor="#BFDBFE" />
            <stop offset="100%" stopColor="#EFF6FF" />
          </linearGradient>
          <filter id="connector-shadow" x="-20%" y="-10%" width="140%" height="120%">
            <feDropShadow dx="1" dy="2" stdDeviation="2" floodOpacity="0.12" />
          </filter>
        </defs>
        {/* Wedge: left = vertical (top to center), top = horizontal, right = full height, bottom = diagonal */}
        <path
          d={`M0 ${topY} L47 0 L47 ${VIEWBOX_HEIGHT} L0 ${centerY} Z`}
          fill="url(#connector-arrow-gradient)"
          filter="url(#connector-shadow)"
        />
      </svg>
    </div>
  );
}

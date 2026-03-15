"use client";

import React from "react";
import { energyLevel } from "./energy-level.tv";
import { EnergyLevelProps } from "@/types/dashboard";
import { Button, SurfaceCard } from "@/components/ui";

const EnergyLevel: React.FC<EnergyLevelProps> = ({
  currentValue,
  totalValue,
  unit = "min",
  period = "1 hour/Week",
  mode = "Slow and Steady",
}) => {
  const {
    badge,
    progressContainer,
    svgContainer,
    metricsContainer,
    currentValue: currentValueStyle,
    period: periodStyle,
    footer,
  } = energyLevel();

  // Calculate progress percentage (0 to 1)
  // Handle division by zero or undefined totalValue
  const progress = totalValue > 0 
    ? Math.min(Math.max(currentValue / totalValue, 0), 1)
    : 0;
  const remaining = Math.max(totalValue - currentValue, 0);

  // SVG arc calculations
  const radius = 80;
  const centerX = 100;
  const centerY = 100;

  const circumference = Math.PI * radius; // Half circle circumference

  // Calculate arc path
  const startX = centerX - radius;
  const startY = centerY;
  const endX = centerX + radius;
  const endY = centerY;

  // Create arc path using SVG path commands
  const arcPath = `M ${startX} ${startY} A ${radius} ${radius} 0 0 1 ${endX} ${endY}`;

  // Calculate dash offset for progress
  // Ensure dashOffset is always a valid number
  const progressLength = circumference * progress;
  const dashOffset = isNaN(progressLength) ? circumference : circumference - progressLength;

  return (
    <SurfaceCard>
      {/* Header */}
      <SurfaceCard.Header>
        <SurfaceCard.Title>Your Energy Level</SurfaceCard.Title>
        {mode && <div className={badge()}>{mode}</div>}
      </SurfaceCard.Header>

      <div className="">
        {/* Progress Container */}
        <div className={progressContainer()}>
          {/* SVG Arc */}
          <div className={svgContainer()}>
            <svg
              viewBox="0 0 200 100"
              className="w-full h-auto"
              preserveAspectRatio="xMidYMid meet"
            >
              {/* Background arc (remaining portion) - Light pink/salmon */}
              <path
                d={arcPath}
                stroke="#F7A8B7"
                strokeWidth="20"
                fill="none"
                strokeLinecap="round"
              />
              {/* Progress arc (filled portion) - Cyan/teal */}
              <path
                d={arcPath}
                stroke="#06b6d4"
                strokeWidth="20"
                fill="none"
                strokeDasharray={circumference}
                strokeDashoffset={isNaN(dashOffset) ? circumference : dashOffset}
                className="transition-all duration-500 ease-out"
              />
            </svg>
          </div>

          {/* Central Metrics */}
          <div className={metricsContainer()}>
            <div className={currentValueStyle()}>
              {currentValue}
              {unit}
            </div>
            <div className={periodStyle()}>{period}</div>
          </div>
        </div>

        {/* Footer */}
        <p className={footer()}>
          Remaining{" "}
          <span className="font-bold">
            {Math.round(remaining)} {unit}s
          </span>
        </p>
      </div>
    </SurfaceCard>
  );
};

export default EnergyLevel;

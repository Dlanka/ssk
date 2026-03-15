import React from "react";

interface SwitchIconProps {
  color: string;
}

export const NoIcon = ({ color }: SwitchIconProps) => (
  <svg
    aria-hidden="true"
    width="16"
    height="16"
    viewBox="0 0 16 16"
    fill="none"
  >
    <circle cx="8" cy="8" r="5.75" stroke={color} strokeWidth="1.5" />
    <path
      d="M4.6 11.4L11.4 4.6"
      stroke={color}
      strokeWidth="1.5"
      strokeLinecap="round"
    />
  </svg>
);

export const YesIcon = ({ color }: SwitchIconProps) => (
  <svg
    aria-hidden="true"
    width="16"
    height="16"
    viewBox="0 0 16 16"
    fill="none"
  >
    <path
      d="M4 8.3L6.8 11L12 5.8"
      stroke={color}
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

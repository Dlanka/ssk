import React from "react";

import { switchOption, switchRoot } from "./switch.tv";
import { NoIcon, YesIcon } from "./SwitchIcons";
import type { SwitchViewProps } from "./types";

const SwitchView = ({
  value,
  onChange,
  onBlur,
  disabled,
  yesLabel = "Yes",
  noLabel = "No",
  className,
}: SwitchViewProps) => {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={value}
      aria-label={`${value ? yesLabel : noLabel}`}
      disabled={disabled}
      onBlur={onBlur}
      onClick={() => onChange(!value)}
      className={switchRoot({ className, disabled: !!disabled })}
    >
      <span
        className={switchOption({
          state: value ? "blue" : "slate",
          selected: !value,
          disabled: false,
        })}
      >
        <NoIcon color="currentColor" />
        <span>{noLabel}</span>
      </span>
      <span
        className={switchOption({
          state: value ? "blue" : "slate",
          selected: value,
          disabled: false,
        })}
      >
        <YesIcon color="currentColor" />
        <span>{yesLabel}</span>
      </span>
    </button>
  );
};

export default SwitchView;

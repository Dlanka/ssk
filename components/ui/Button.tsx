"use client";

import { IconName } from "@/utils/icons";
import { tv, VariantProps } from "@/utils/tv";
import React from "react";
import Icon from "./Icon";

const button = tv({
  base: "flex items-center gap-2 cursor-pointer justify-center whitespace-nowrap",
  variants: {
    size: {
      sm: "h-8 mx-h-8 px-4 text-sm",
      md: "h-10 mx-h-10 px-6 text-base",
      lg: "h-12 mx-h-12 px-6 text-lg",
    },

    shape: {
      rounded: "rounded-full",
      square: "rounded",
    },

    variant: {
      filled: "text-white",
      outlined: "bg-transparent border",
    },

    tone: {
      primary: "",
      secondary: "",
      success: "",
      danger: "",
      info: "",
      warning: "",
      "neutral-variant": "",
    },

    disabled: {
      true: "cursor-auto bg-neutral-50",
      false: "",
    },
  },

  compoundVariants: [
    {
      variant: "filled",
      tone: "primary",
      className: "bg-primary-500 hover:bg-primary-600 active:bg-primary-700",
    },
    {
      variant: "filled",
      tone: "secondary",
      className:
        "bg-secondary-500 hover:bg-secondary-600 active:bg-secondary-700",
    },
    {
      variant: "filled",
      tone: "success",
      className: "bg-success-500 hover:bg-success-600 active:bg-success-700",
    },
    {
      variant: "filled",
      tone: "warning",
      className:
        "bg-warning-400 hover:bg-warning-500 active:bg-warning-600 text-warning-950",
    },
    {
      variant: "filled",
      tone: "danger",
      className: "bg-error-500 hover:bg-error-600 active:bg-error-700",
    },
    {
      variant: "filled",
      tone: "info",
      className: "bg-info-500 hover:bg-info-600 active:bg-info-700",
    },
    {
      variant: "filled",
      tone: "neutral-variant",
      className:
        "bg-neutral-variant-400 hover:bg-neutral-variant-500 active:bg-neutral-variant-600",
    },

    // Outlined button
    {
      variant: "outlined",
      tone: "primary",
      className:
        "border-primary-500 text-primary-500 bg-transparent hover:bg-primary-50 active:bg-primary-100",
    },
    {
      variant: "outlined",
      tone: "secondary",
      className:
        "border-secondary-500 text-secondary-500 bg-transparent hover:bg-secondary-50 active:bg-secondary-100",
    },
    {
      variant: "outlined",
      tone: "success",
      className:
        "border-success-500 text-success-500 bg-transparent hover:bg-success-50 active:bg-success-100",
    },
    {
      variant: "outlined",
      tone: "danger",
      className:
        "border-error-500 text-error-500 bg-transparent hover:bg-error-50 active:bg-error-100",
    },
    {
      variant: "outlined",
      tone: "info",
      className:
        "border-info-500 text-info-500 bg-transparent hover:bg-info-50 active:bg-info-100",
    },
    {
      variant: "outlined",
      tone: "neutral-variant",
      className:
        "border-neutral-variant-500 text-neutral-variant-900 bg-transparent hover:bg-neutral-variant-50 active:bg-neutral-variant-100",
    },

    // Disabled button
    {
      variant: "filled",
      disabled: true,
      className: "bg-neutral-400 hover:bg-neutral-400",
    },
  ],

  defaultVariants: {
    variant: "filled",
    shape: "square",
    tone: "primary",
    size: "sm",
  },
});

type ButtonVariants = VariantProps<typeof button>;

interface ButtonProps
  extends ButtonVariants,
    React.ButtonHTMLAttributes<HTMLButtonElement> {
  label: string;
  leadingIcon?: IconName;
  trailingIcon?: IconName;
}

const Button = (props: ButtonProps) => {
  const {
    size,
    variant,
    label,
    trailingIcon,
    leadingIcon,
    className,
    disabled,
    tone,
    shape,
    ...restProps
  } = props;

  return (
    <button
      className={button({ className, size, variant, disabled, tone, shape })}
      disabled={disabled}
      {...restProps}
    >
      {/* Leading Icon */}
      {leadingIcon ? (
        <span className="inline-flex items-center justify-center text-base -ml-0.5">
          <Icon strokeWidth={3} name={leadingIcon} />
        </span>
      ) : null}

      {/* Button Label */}
      <span className="inline-flex items-center justify-center font-medium">
        {label}
      </span>

      {/* Trailing Icon */}
      {trailingIcon ? (
        <span className="inline-flex items-center justify-center text-base -mr-0.5">
          <Icon strokeWidth={3} name={trailingIcon} />
        </span>
      ) : null}
    </button>
  );
};

export default Button;

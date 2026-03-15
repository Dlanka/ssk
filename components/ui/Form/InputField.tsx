"use client";

import React from "react";

import { tv, VariantProps } from "@/utils/tv";
import { formField } from "./form-field.tv";

const input = tv({ extend: formField, base: "" });

type InputVariant = VariantProps<typeof input>;

interface InputFieldProps
  extends InputVariant,
    React.InputHTMLAttributes<HTMLInputElement> {}

const InputField = ({ className, ...restProps }: InputFieldProps) => {
  return <input className={input({ className })} {...restProps} />;
};

export default InputField;

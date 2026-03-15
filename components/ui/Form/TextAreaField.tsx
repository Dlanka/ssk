"use client";

import React from "react";
import { tv, VariantProps } from "@/utils/tv";
import { formField } from "./form-field.tv";

const textArea = tv({
  extend: formField,
  base: "min-h-[120px] py-3 resize-y",
});

type TextAreaVariant = VariantProps<typeof textArea>;

interface TextAreaFieldProps
  extends TextAreaVariant,
    React.TextareaHTMLAttributes<HTMLTextAreaElement> {}

const TextAreaField = ({ className, ...restProps }: TextAreaFieldProps) => {
  return <textarea className={textArea({ className })} {...restProps} />;
};

export default TextAreaField;

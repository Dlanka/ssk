"use client";

import { icons } from "@/utils/icons";
import { HelpCircle, type LucideProps } from "lucide-react";

interface IconProps extends LucideProps {
  name?: keyof typeof icons;
}

const Icon = ({ name, size = "1em", ...rest }: IconProps) => {
  const Icon = name && icons[name] ? icons[name] : HelpCircle;

  return (
    <Icon
      width={size}
      height={size}
      // className={cn("w-[1em] h-[1em]", className)}
      {...rest}
    />
  );
};

export default Icon;

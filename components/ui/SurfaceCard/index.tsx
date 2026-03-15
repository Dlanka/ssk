import React from "react";
import { tv, VariantProps } from "tailwind-variants";

const surfaceCard = tv({
  base: "rounded-2xl px-4 py-4 md:px-6 md:py-4 w-full flex flex-col gap-4",
  variants: {
    variant: {
      default: "bg-white",
      neutral: "bg-neutral-50",
    },
  },
  defaultVariants: {
    variant: "default",
  },
});

interface SurfaceCardProps extends VariantProps<typeof surfaceCard> {
  children: React.ReactNode;
  className?: string;
}

const SurfaceCard = ({
  children,
  variant = "default",
  className,
}: SurfaceCardProps) => {
  return <div className={surfaceCard({ variant, className })}>{children}</div>;
};

const Title = ({ children }: { children: React.ReactNode }) => {
  return (
    <div className="text-xl md:text-2xl font-bold text-primary-950">
      {children}
    </div>
  );
};

const Header = ({ children }: { children: React.ReactNode }) => {
  return (
    <div className="flex items-center justify-between gap-1">{children}</div>
  );
};

SurfaceCard.Title = Title;
SurfaceCard.Header = Header;

export default SurfaceCard;

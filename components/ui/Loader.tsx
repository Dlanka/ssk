"use client";

import React from "react";
import { AnimatePresence, motion } from "motion/react";
import Spinner from "./Spinner";
import { cn } from "tailwind-variants";

function InnerLoader({ text = "Ziksa", showText = true }: LoaderProps) {
  return (
    <div className="flex gap-2 items-center">
      <Spinner size="size-24" />
      {showText ? (
        <div className="text-body h-6 text-primary-900 font-medium">{text}</div>
      ) : null}
    </div>
  );
}

type LoaderProps = {
  text?: string;
  showText?: boolean;
  isFullScreen?: boolean;
  isBgTransparent?: boolean;
};

const Loader = ({
  text = "Ziksa",
  showText = true,
  isFullScreen = false,
  isBgTransparent = false,
}: LoaderProps) => {
  if (isFullScreen) {
    return (
      <AnimatePresence mode="popLayout">
        <motion.div
          className={cn(
            "absolute top-0 left-0 w-full h-full flex items-center justify-center z-50",
            isBgTransparent ? "bg-transparent" : "bg-white/80"
          )}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5, ease: [0.4, 0, 0.2, 1] }}
        >
          <InnerLoader text={text} showText={showText} />
        </motion.div>
      </AnimatePresence>
    );
  }

  return <InnerLoader text={text} showText={showText} />;
};

export default Loader;

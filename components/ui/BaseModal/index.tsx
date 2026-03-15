"use client";

import React, { useEffect, useRef } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion } from "motion/react";
import { modal, ModalVariants } from "./modal.tv";
import Icon from "../Icon";
import { cn } from "tailwind-variants";

export interface BaseModalHeaderProps {
  /** Header title (e.g. "Create Lesson") */
  title?: React.ReactNode;
  /** Content aligned to the right (e.g. Preview link, actions) */
  rightActions?: React.ReactNode;
  /** Custom header content; when provided, title and rightActions are ignored */
  children?: React.ReactNode;
  /** Optional class name for the header wrapper */
  className?: string;
  titleClassName?: string;
  rightActionsClassName?: string;
}

function BaseModalHeader({
  title,
  rightActions,
  children,
  className,
  titleClassName,
  rightActionsClassName,
}: BaseModalHeaderProps) {
  if (children != null) {
    return <div className={className ?? "shrink-0 mb-4"}>{children}</div>;
  }
  return (
    <div className={cn("flex shrink-0 mb-4 w-full", className)}>
      <div className="flex items-center justify-between w-full">
        {title != null && (
          <h2
            className={cn("text-xl font-bold text-primary-950", titleClassName)}
          >
            {title}
          </h2>
        )}

        {rightActions != null && (
          <div
            className={cn(
              "flex items-center justify-end",
              rightActionsClassName
            )}
          >
            {rightActions}
          </div>
        )}
      </div>
    </div>
  );
}

interface BaseModalProps extends ModalVariants {
  /**
   * Controls the visibility of the modal
   */
  visibility: boolean;

  /**
   * Callback fired when the close button is clicked
   */
  onClose: () => void;

  /**
   * Callback fired when clicking outside the modal (on backdrop)
   * If not provided, outside click will not close the modal
   */
  onOuterClose?: () => void;

  /**
   * Children to render inside the modal content
   */
  children: React.ReactNode;

  /**
   * Custom className for modal content to control size
   * Can be Tailwind classes or custom classes
   */
  contentClassName?: React.HTMLAttributes<HTMLDivElement>["className"];

  /**
   * Custom className for backdrop
   */
  backdropClassName?: React.HTMLAttributes<HTMLDivElement>["className"];

  /**
   * Whether to enable closing on outside click
   * @default true
   */
  closeOnOutsideClick?: boolean;

  /**
   * Whether the modal content area is scrollable
   * @default true
   */
  scrollable?: boolean;
}

const BaseModal: React.FC<BaseModalProps> = ({
  visibility,
  onClose,
  onOuterClose,
  children,
  radius = "md",
  contentClassName,
  backdropClassName,
  closeOnOutsideClick = true,
  scrollable = true,
}) => {
  const modalContentRef = useRef<HTMLDivElement>(null);
  const backdropRef = useRef<HTMLDivElement>(null);

  // Handle ESC key press
  useEffect(() => {
    if (!visibility) return;

    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
      }
    };

    document.addEventListener("keydown", handleEscape);
    return () => {
      document.removeEventListener("keydown", handleEscape);
    };
  }, [visibility, onClose]);

  // Prevent body scroll when modal is open
  useEffect(() => {
    if (visibility) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }

    return () => {
      document.body.style.overflow = "";
    };
  }, [visibility]);

  // Handle backdrop click
  const handleBackdropClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!closeOnOutsideClick) return;

    // Only close if clicking directly on backdrop, not on modal content
    if (e.target === backdropRef.current) {
      if (onOuterClose) {
        onOuterClose();
      } else {
        onClose();
      }
    }
  };

  // Check if we're in the browser environment
  if (typeof window === "undefined") return null;

  const modalRoot = document.getElementById("modal-root");
  if (!modalRoot) return null;

  const { backdrop, content, scrollable: scrollableSlot, closeButton } =
    modal({ scrollable });

  const modalContent = (
    <AnimatePresence mode="wait">
      {visibility && (
        <motion.div
          ref={backdropRef}
          className={backdrop({ className: backdropClassName })}
          onClick={handleBackdropClick}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{
            duration: 0.2,
            ease: [0.4, 0, 0.2, 1],
            delay: 0.15, // Delay backdrop fade out after modal slides down
          }}
        >
          <motion.div
            ref={modalContentRef}
            className={content({ radius, className: contentClassName })}
            onClick={(e) => e.stopPropagation()}
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 50 }}
            transition={{
              duration: 0.25,
              ease: [0.4, 0, 0.2, 1],
              delay: 0.1, // Delay modal appearance after backdrop on enter
            }}
          >
            {/* Close Button */}
            <button
              type="button"
              onClick={onClose}
              className={closeButton()}
              aria-label="Close modal"
            >
              <Icon name="x" size={20} className="text-gray-600" />
            </button>

            {/* Content Wrapper (scrollable or not via prop) */}
            <div className={scrollableSlot()}>{children}</div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );

  return createPortal(modalContent, modalRoot);
};

const BaseModalWithHeader = BaseModal as typeof BaseModal & {
  Header: React.FC<BaseModalHeaderProps>;
};
BaseModalWithHeader.Header = BaseModalHeader;

export default BaseModalWithHeader;

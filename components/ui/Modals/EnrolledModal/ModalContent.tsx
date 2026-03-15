"use client";

import React from "react";
import Image from "next/image";
import { Button } from "@/components/ui";
import { enrolledModal } from "./enrolled-modal.tv";

interface ModalContentProps {
  courseTitle?: string | null;
  onClose: () => void;
  onStartLearning?: () => void;
}

const ModalContent = ({
  courseTitle,
  onClose,
  onStartLearning,
}: ModalContentProps) => {
  const styles = enrolledModal();

  const handleStartLearning = () => {
    onStartLearning?.();
    onClose();
  };

  return (
    <>
      {/* Top section with confetti background image */}
      <div className={styles.topSection()}>
        <Image
          src="/images/modal/enrolled-modal/bg-image.svg"
          alt=""
          role="presentation"
          fill
          className={styles.bgImage()}
          priority
          sizes="(max-width: 640px) 100vw, 589px"
          style={{ objectPosition: "top" }}
        />
      </div>

      {/* Main content */}
      <div className={styles.content()}>
        <h1 className={styles.heading()}>You&apos;re enrolled!</h1>

        <div className="space-y-0.5">
          <p className={styles.subtext()}>
            You&apos;ve successfully enrolled in
          </p>

          <h2 className={styles.courseTitle()}>
            &quot;{courseTitle ?? "Course"}&quot;
          </h2>
        </div>

        <p className={styles.message()}>
          You&apos;re all set to begin your learning journey.
        </p>

        <div className={styles.cta()}>
          <Button
            label="Start Learning"
            tone="primary"
            variant="filled"
            shape="rounded"
            size="lg"
            onClick={handleStartLearning}
            className="w-full"
          />
        </div>
      </div>
    </>
  );
};

export default ModalContent;

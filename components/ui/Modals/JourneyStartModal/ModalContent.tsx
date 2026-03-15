"use client";

import React from "react";
import Image from "next/image";
import { LearnerProfile } from "@/types/learner";
import { Button } from "@/components/ui";

interface ModalContentProps {
  profile: LearnerProfile | null;
  onClose: () => void;
}

const ModalContent = ({ profile, onClose }: ModalContentProps) => {
  if (!profile) return null;

  return (
    <div className=" flex flex-col items-center px-5 xl:px-7 py-8 xl:py-10 text-center">
      {/* Title Section */}
      <h1 className="text-3xl xl:text-4xl font-bold text-primary-950 ">
        Your learning journey begins!
      </h1>

      {/* Illustration Section */}
      <div className="w-full max-w-md">
        <Image
          src="/images/modal/journey-start-modal/archetype.svg"
          alt="Learning archetype illustration"
          width={400}
          height={400}
          className="w-full h-auto"
          priority
        />
      </div>

      {/* Archetype Section */}
      <div className="w-full">
        <p className="text-base text-primary-950">Your Learning Archetype is</p>
        <h2 className="text-xl xl:text-3xl font-bold text-primary-950">
          {profile.archetypeName}
        </h2>
        <p className="text-base text-primary-950">{profile.description}</p>
      </div>

      {/* Motivational Prompt Section */}
      <div className="mt-6 w-full">
        <p className="text-primary-950 text-lg xl:text-xl font-normal">
          Your <span className="font-bold text-primary-500">Motivational</span>{" "}
          Prompt
        </p>
        <p className="text-base text-primary-950 mt-1">
          {profile.motivationalStatement}
        </p>
      </div>

      {/* Action Button */}
      <div className="mt-10 w-full max-w-[300px]">
        <Button
          label="Let's Begin"
          tone="primary"
          variant="filled"
          shape="rounded"
          size="lg"
          onClick={onClose}
          className="w-full"
        />
      </div>
    </div>
  );
};

export default ModalContent;

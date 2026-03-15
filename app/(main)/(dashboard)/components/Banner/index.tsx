"use client";

import React from "react";
import Image from "next/image";
import { banner, BannerVariants } from "./banner.tv";
import { Button, TextSkeleton, ButtonSkeleton } from "@/components/ui";
import { cn } from "tailwind-variants";
import { useAuthStore } from "@/stores/auth.store";
import { LearnerArchetypeProfile } from "@/types/learner";

interface BannerProps extends BannerVariants {
  /**
   * Button label text
   * @default "Explore Your Archetype"
   */
  buttonLabel?: string;

  /**
   * Button click handler
   */
  onButtonClick?: () => void;

  /**
   * Custom className for the banner container
   */
  className?: string;

  /**
   * Archetype profile
   */
  archetypeProfile?: LearnerArchetypeProfile;
}

const Banner: React.FC<BannerProps> = ({
  buttonLabel = "Explore Your Archetype",
  onButtonClick,
  className,
  archetypeProfile,
}) => {
  const {
    container,
    bgGridLayer,
    bgElementsLayer,
    bgBottomShape,
    content,
    leftSection,
    greeting,
    message: messageStyle,
    messageUnderline,
    archetypeInfo,
    archetypeTitle,
    archetypeName: archetypeNameStyle,
    archetypeDescription: archetypeDescriptionStyle,
    buttonWrapper,
    rightSection,
    imageContainer,
    image: imageStyle,
  } = banner();

  const user = useAuthStore((s) => s.user);

  return (
    <div className={cn(container(), className)}>
      {/* Background Layer */}
      <div className="absolute inset-0 w-full h-full z-0">
        <div
          className={bgGridLayer()}
          style={{ backgroundImage: `url(/images/banners/layer-grid.png)` }}
        />
        <div
          className={bgElementsLayer()}
          style={{ backgroundImage: `url(/images/banners/layer-elements.png)` }}
        />
      </div>

      {/* Content */}
      <div className={content({ className: "md:max-w-7xl md:mx-auto" })}>
        {/* Left Section - Content */}
        <div className={leftSection()}>
          {/* Greeting */}
          <h2 className={greeting()}>Hi {user?.fullname},</h2>

          {/* Main Message */}
          {!archetypeProfile ? (
            <div className="mb-6 lg:mb-12">
              <TextSkeleton
                lines={2}
                width={["w-3/4", "w-1/2"]}
                height="h-8"
                gap="gap-2"
              />
            </div>
          ) : (
            <h1 className={messageStyle()}>
              {archetypeProfile.motivationalStatement}
              <div className={messageUnderline()}>
                <Image
                  src="/images/banners/underline.png"
                  alt="Underline"
                  fill
                  objectFit="contain"
                  objectPosition="left"
                />
              </div>
            </h1>
          )}

          {/* Archetype Information */}
          {!archetypeProfile ? (
            <div className={archetypeInfo()}>
              <TextSkeleton lines={1} width="w-48" height="h-5" />
              <TextSkeleton
                lines={2}
                width={["w-full", "w-2/3"]}
                height="h-4"
              />
            </div>
          ) : (
            <div className={archetypeInfo()}>
              <p className={archetypeTitle()}>
                Your archetype is{" "}
                <span className={archetypeNameStyle()}>
                  {archetypeProfile.archetypeName}
                </span>
              </p>
              <p className={archetypeDescriptionStyle()}>
                {archetypeProfile.shortDescription}
              </p>
            </div>
          )}

          {/* CTA Button */}
          <div className={buttonWrapper()}>
            {!archetypeProfile ? (
              <ButtonSkeleton size="lg" width="w-48" />
            ) : (
              <Button
                label={buttonLabel}
                trailingIcon="chevron-right"
                size="lg"
                tone="primary"
                onClick={onButtonClick}
                shape="rounded"
              />
            )}
          </div>
        </div>

        {/* Right Section - Image Container */}
        <div className={rightSection("justify-start")}>
          <div className={imageContainer()}>
            <Image
              src="/images/pages/dashboard/banner/banner-side-image.png"
              alt="Dashboard illustration"
              width={500}
              height={500}
              className={imageStyle()}
              priority
              quality={90}
              // fill
              objectFit="cover"
              sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 40vw"
            />
          </div>
        </div>
      </div>

      <div className={bgBottomShape()} />
    </div>
  );
};

export default Banner;

"use client";

import React from "react";
import { Avatar } from "@/components/ui";
import Icon from "@/components/ui/Icon";
import { cn } from "tailwind-variants";

interface SocialLinks {
  facebook?: string;
  instagram?: string;
  linkedin?: string;
}

interface InstructorProfileProps {
  name: string;
  title: string;
  avatarSrc: string;
  biography: string | string[];
  socialLinks?: SocialLinks;
  className?: string;
}

const InstructorProfile: React.FC<InstructorProfileProps> = ({
  name,
  title,
  avatarSrc,
  biography,
  socialLinks,
  className,
}) => {
  const biographyTexts = Array.isArray(biography) ? biography : [biography];

  return (
    <div className={cn("w-full", className || "")}>
      {/* Header Section: Avatar, Name, Title, and Social Links */}
      <div className="flex items-start gap-4 md:gap-6 mb-4 md:mb-6">
        {/* Avatar */}
        <div className="shrink-0">
          <Avatar src={avatarSrc} size="48" rounded="full" />
        </div>

        {/* Name, Title, and Social Links Container */}
        <div className="flex-1 flex items-start justify-between gap-4">
          {/* Name and Title */}
          <div className="flex-1">
            <h3 className="text-lg font-semibold text-primary-950">{name}</h3>
            <p className="text-sm text-primary-950">{title}</p>
          </div>

          {/* Social Media Icons */}
          {socialLinks && (
            <div className="flex items-center gap-3 md:gap-4 shrink-0">
              {socialLinks.facebook && (
                <a
                  href={socialLinks.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-black hover:text-black/60 transition-colors"
                  aria-label={`${name}'s Facebook profile`}
                >
                  <Icon name="facebook" size={24} strokeWidth={1} />
                </a>
              )}

              {socialLinks.instagram && (
                <a
                  href={socialLinks.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-black hover:text-black/60 transition-colors"
                  aria-label={`${name}'s Instagram profile`}
                >
                  <Icon name="instagram" size={24} strokeWidth={1} />
                </a>
              )}

              {socialLinks.linkedin && (
                <a
                  href={socialLinks.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-black hover:text-black/60 transition-colors"
                  aria-label={`${name}'s LinkedIn profile`}
                >
                  <Icon name="linkedin" size={24} strokeWidth={1} />
                </a>
              )}
            </div>
          )}
        </div>
      </div>

      {/* Biography Section */}
      <div className="space-y-4">
        {biographyTexts.map((text, index) => (
          <p key={index} className="text-base text-primary-950 leading-relaxed">
            {text}
          </p>
        ))}
      </div>
    </div>
  );
};

export default InstructorProfile;

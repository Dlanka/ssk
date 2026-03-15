"use client";

import Image from "next/image";
import React, { useState } from "react";
import { avatar, AvatarVariants } from "./avatar.tv";

const AVATAR_PLACEHOLDER = "/images/avatar-placeholder.png";

function isValidImageSrc(src: string): boolean {
  if (!src || typeof src !== "string" || src.trim() === "") return false;
  // Relative path (e.g. /images/avatar.png)
  if (src.startsWith("/")) return true;
  // Absolute URL
  try {
    new URL(src);
    return true;
  } catch {
    return false;
  }
}

interface AvatarProps extends AvatarVariants {
  src: string;
}

const Avatar = ({ src, rounded, size }: AvatarProps) => {
  const validSrc = isValidImageSrc(src);
  const [failedSrc, setFailedSrc] = useState<string | null>(null);

  const showPlaceholder = !validSrc || failedSrc === src;

  return (
    <div className={avatar({ rounded, size })}>
      <Image
        src={showPlaceholder ? AVATAR_PLACEHOLDER : src}
        alt="Avatar Image"
        placeholder="empty"
        fill
        objectFit="cover"
        onError={() => setFailedSrc(src)}
      />
    </div>
  );
};

export default Avatar;

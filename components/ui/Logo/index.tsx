"use client";

// import Image from "next/image";

const Logo = () => {
  return (
    <div className="relative h-6">
      {/* <Image src="/Logo.svg" alt="Logo" fill /> */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/Logo.svg" alt="Logo" className="max-h-full" />
    </div>
  );
};

export default Logo;

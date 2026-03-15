"use client";

import { Loader } from "@/components/ui";
import Image from "next/image";
import React from "react";
import { cn } from "tailwind-variants";

type AuthLayoutProps = {
  children: React.ReactNode;
  imageUrl: string;
  title: string;
  imageClassName?: string;
  isLoading?: boolean;
};

const AuthLayout = ({
  children,
  imageUrl,
  title,
  imageClassName,
  isLoading,
}: AuthLayoutProps) => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-neutral-100 sm:p-4 md:p-4">
      {isLoading ? <Loader isFullScreen /> : null}

      {/* Main Card Container */}
      <div className="w-full md:min-h-[700px] max-w-6xl bg-primary-500 rounded-lg shadow-lg flex flex-col md:flex-row relative md:rounded-tr-10xl md:rounded-br-10xl ">
        {/* Left Panel - Promotional Section */}
        <div className="relative overflow-hidden md:overflow-visible lg:max-w-2/5 flex-1 p-6 sm:p-8 md:py-12 md:px-8 flex flex-col md:justify-start z-0 min-h-[300px] sm:min-h-[450px] md:min-h-auto">
          {/* Ziksa Logo */}
          <div className="text-white font-medium text-xl sm:text-2xl mb-4 md:mb-0 z-2">
            Ziksa
          </div>

          {/* Main Content */}
          <div className="flex flex-col max-w-3/4 sm:max-w-4/5 md:max-w-full flex-1 md:flex-none sm:mb-24 justify-start z-2">
            <h1 className="text-white text-3xl sm:text-4xl font-bold mb-2 sm:mb-3 leading-tight">
              is an AI-powered learning delivery platform
            </h1>
            <p className="text-white text-base opacity-90 leading-relaxed">
              Ziksa enables organizations, instructors, and learners to create,
              deliver, manage, and optimize courses at scale.
            </p>
          </div>

          <div className="w-full h-full absolute inset-0 bg-primary-500/70 z-1 md:hidden"></div>

          {/* Woman Image - Placeholder for now */}
          <div className="absolute  translate-x-1/2 w-full h-full bottom-0 md:left-auto md:translate-x-0 md:w-[390px] md:h-[390px] z-0">
            <div className="relative w-full h-full mx-auto">
              <Image
                src={imageUrl}
                alt="Woman"
                fill
                className={cn("object-cover", imageClassName)}
              />
            </div>
          </div>

          {/* Floating Statistic Cards */}
          {/* "8000+ Online Courses" Card */}
          <div className="absolute -right-8 top-6/12 bg-white -rotate-8 rounded-full p-3 px-8 shadow-lg w-48 z-20 hidden md:block">
            <div className="text-neutral-900 font-bold text-2xl ">8000+</div>
            <div className="text-neutral-400 text-base">Online Courses</div>
          </div>

          {/* "60K+ Active Learners" Card */}
          <div className="absolute -left-24 bottom-12 bg-white rounded-xl p-4 pr-6 shadow-lg z-20 hidden xl:block">
            <div className="flex items-center gap-2 mb-3 text-neutral-100">
              <Image
                src="/images/auth/about-icon.svg"
                alt="About Icon"
                width={48}
                height={48}
                className="text-neutral-100"
              />
            </div>
            <div className="text-neutral-900 font-bold text-2xl mb-3">60K+</div>
            <div className="text-neutral-400 text-base">Active Learners</div>
          </div>
        </div>

        {/* Right Panel - Login Form Section */}
        <div className="relative flex-1 p-6 sm:p-8 md:p-12 flex flex-col bg-white rounded-lg md:rounded-b-9xl md:rounded-tl-9xl md:rounded-bl-9xl md:rounded-tr-9xl z-10">
          {/* Language Selector */}
          <div className="flex justify-end mb-6 sm:mb-8">
            <select className="text-neutral-500 text-xs sm:text-sm bg-transparent border-none outline-none cursor-pointer">
              <option>English (UK)</option>
            </select>
          </div>

          {/* Main Form Content */}
          <div className="flex-1 flex flex-col justify-center max-w-md mx-auto w-full">
            {/* Welcome Heading */}
            <h2 className="text-primary-950 text-2xl sm:text-3xl md:text-4xl font-bold mb-6 sm:mb-8 md:mb-12 text-center">
              {title}
            </h2>

            <div className="flex-1">{children}</div>

            {/* Separator */}
            {/* <div className="flex items-center gap-4 mb-6">
              <div className="flex-1 h-px bg-neutral-300"></div>
              <span className="text-neutral-600 text-sm">OR</span>
              <div className="flex-1 h-px bg-neutral-300"></div>
            </div> */}

            {/* Continue with Google Button */}
            {/* <div className="mb-8">
              <button className="w-full h-12 px-4 border border-neutral-300 rounded-lg bg-white text-neutral-900 hover:bg-neutral-50 flex items-center justify-center gap-3 font-medium transition-colors">
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 20 20"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M19.6 10.2273C19.6 9.51818 19.5364 8.83636 19.4182 8.18182H10V12.05H15.3818C15.15 13.3 14.4455 14.3591 13.3864 15.0682V17.5773H16.6182C18.5091 15.8364 19.6 13.2727 19.6 10.2273Z"
                    fill="#4285F4"
                  />
                  <path
                    d="M10 20C12.7 20 14.9636 19.1045 16.6182 17.5773L13.3864 15.0682C12.4909 15.6682 11.3455 16.0227 10 16.0227C7.39545 16.0227 5.19091 14.2636 4.40455 11.9H1.06364V14.4909C2.70909 17.7591 6.09091 20 10 20Z"
                    fill="#34A853"
                  />
                  <path
                    d="M4.40455 11.9C4.20455 11.3 4.09091 10.6591 4.09091 10C4.09091 9.34091 4.20455 8.7 4.40455 8.1V5.50909H1.06364C0.386364 6.85909 0 8.38636 0 10C0 11.6136 0.386364 13.1409 1.06364 14.4909L4.40455 11.9Z"
                    fill="#FBBC05"
                  />
                  <path
                    d="M10 3.97727C11.4682 3.97727 12.7864 4.48182 13.8227 5.47273L16.6909 2.60455C14.9591 0.990909 12.6955 0 10 0C6.09091 0 2.70909 2.24091 1.06364 5.50909L4.40455 8.1C5.19091 5.73636 7.39545 3.97727 10 3.97727Z"
                    fill="#EA4335"
                  />
                </svg>
                <span>Continue with Google</span>
              </button>
            </div> */}

            {/* Powered by mi Footer */}
            <div className="text-center mt-12 md:mt-1 justify-self-end">
              <div className="flex items-center justify-center gap-2">
                <span className="text-primary-950 text-xs">Powered by</span>
                <a
                  href="https://www.mi.com"
                  target="_blank"
                  className="flex items-center gap-1"
                >
                  <Image
                    src="/mi-logo.svg"
                    alt="Mi Logo"
                    width={20}
                    height={20}
                  />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AuthLayout;

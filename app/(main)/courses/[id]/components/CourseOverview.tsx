"use client";

import React from "react";
import Icon from "@/components/ui/Icon";
import { ChipItem } from "@/components/ui";
import { cn } from "tailwind-variants";
import Image from "next/image";

interface CourseOverviewProps {
  learningPoints?: string[];
  skills?: string[];
  outcomes?: string[];
  className?: string;
}

const CourseOverview: React.FC<CourseOverviewProps> = ({
  learningPoints = [
    "Gain a clear, practical understanding of artificial intelligence, machine learning, and large language models—cutting through hype to focus on real capabilities, limitations, and use cases.",
    "Learn how AI processes language, patterns, and data to generate responses, make predictions, and support decision-making, without needing a technical background.",
    "Understand which business and operational problems are well-suited for AI and where traditional systems or human judgment still work better.",
    "Learn why data quality matters, how bias can enter AI systems, and how data directly impacts the accuracy and reliability of AI outcomes.",
  ],
  skills = [
    "AI",
    "AI Literacy",
    "Critical Thinking",
    "AI in Business",
    "Artificial Intelligence Basics",
    "Machine Learning Fundamentals",
    "Basic Statistics",
    "Data-Driven Decision Making",
    "Pattern Recognition",
    "Predictive Thinking",
    "Automation",
    "AI Awareness",
    "Data Interpretation",
  ],
  outcomes = [
    "Explain AI concepts with confidence, including artificial intelligence, machine learning, and large language models, using clear, non-technical language.",
    "Differentiate between realistic AI use cases and hype, enabling you to make informed decisions about when and where AI should be applied.",
    "Frame problems in a way AI can support, identifying suitable inputs, desired outcomes, and success criteria.",
    "Write effective prompts and instructions to guide AI toward accurate, relevant, and useful outputs.",
  ],
  className,
}) => {
  return (
    <section className={cn("w-full relative pb-10 md:pb-12", className || "")}>
      {/* Decorative background pattern - subtle striped teal pattern in bottom right */}
      <div className="absolute bottom-0 right-0 pointer-events-none">
        <Image
          src="/images/banners/bottom-half-ring.svg"
          alt="Bg pattern"
          width={300}
          height={120}
          priority={false}
          className="opacity-50"
        />
      </div>

      <div className="relative z-10">
        {/* Top Section: What You'll Learn and Skills You'll Gain */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 md:gap-12 mb-10 md:mb-12">
          {/* What You'll Learn Section */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-3 md:gap-4 mb-4">
              <div className="md:text-[40px] text-3xl">
                <Icon
                  name="graduation-cap"
                  className="text-primary-950"
                  strokeWidth={1}
                />
              </div>
              <h2 className="text-xl md:text-2xl font-bold text-primary-900">
                What You&apos;ll Learn
              </h2>
            </div>

            {/* Two-column layout for learning points */}
            <div className="w-full">
              {/* Left Column */}
              <ul className="grid md:grid-cols-2 gap-x-4 gap-y-2 md:gap-x-10 md:gap-y-6">
                {learningPoints.map((point, index) => (
                  <li
                    key={index}
                    className="flex items-start gap-3 text-primary-950 text-sm md:text-base leading-relaxed"
                  >
                    <span className="text-primary-950">•</span>
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Skills You'll Gain Section */}
          <div className="lg:col-span-1">
            <h2 className="text-xl md:text-2xl font-bold text-primary-900 mb-4">
              Skills you&apos;ll gain
            </h2>

            {/* Skills Tags */}
            <div className="flex flex-wrap gap-2 md:gap-1.5">
              {skills.map((skill, index) => (
                <ChipItem key={index} size="md">
                  {skill}
                </ChipItem>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom Section: By the end of this course, you'll be able to */}
        <div className="relative">
          <div className="flex items-center gap-4 mb-6">
            <div className="md:text-[40px] text-3xl">
              <Icon
                name="clipboard-check"
                className="text-primary-950"
                strokeWidth={1}
              />
            </div>
            <h2 className="text-xl md:text-2xl font-bold text-primary-900">
              By the end of this course, you&apos;ll be able to
            </h2>
          </div>

          {/* Two-column layout for outcomes */}
          <div className="relative">
            {/* Left Column */}
            <ul className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-x-6 md:gap-y-4">
              {outcomes.map((outcome, index) => (
                <li
                  key={index}
                  className="flex items-start gap-3 text-primary-950 text-sm md:text-base leading-relaxed"
                >
                  <div className="shrink-0 mt-0.5 text-black text-xl">
                    <Icon name="check" strokeWidth={1.5} />
                  </div>
                  <span>{outcome}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CourseOverview;

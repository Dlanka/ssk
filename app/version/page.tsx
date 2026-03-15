"use client";

import React from "react";
import SurfaceCard from "@/components/ui/SurfaceCard";
import { versionHistory, type Version } from "./version-data";

const getStatusBadgeColor = (status: Version["status"]) => {
  switch (status) {
    case "current":
      return "bg-success-100 text-success-700 border-success-200";
    case "upcoming":
      return "bg-info-100 text-info-700 border-info-200";
    default:
      return "bg-neutral-100 text-neutral-600 border-neutral-200";
  }
};

export default function VersionPage() {
  const currentVersion = versionHistory.find((v) => v.status === "current");

  return (
    <div className="min-h-screen bg-neutral-50 p-4 md:p-6 lg:p-8">
      <div className="max-w-4xl mx-auto space-y-6">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl md:text-4xl font-bold text-primary-950 mb-2">
            Release
          </h1>
          <p className="text-neutral-variant-600 text-base md:text-lg">
            Track all release updates and version history
          </p>
        </div>

        {/* Current Version Card */}
        {currentVersion && (
          <SurfaceCard>
            <SurfaceCard.Header>
              <div className="flex items-center gap-3">
                <SurfaceCard.Title>Current Version</SurfaceCard.Title>
                <span
                  className={`px-3 py-1 rounded-full text-xs font-semibold border ${getStatusBadgeColor(
                    currentVersion.status
                  )}`}
                >
                  {currentVersion.status.toUpperCase()}
                </span>
              </div>
            </SurfaceCard.Header>
            <div className="space-y-4">
              <div className="flex flex-col gap-4">
                <div className="flex items-center gap-4">
                  <div className="flex flex-col gap-1">
                    <span className="text-xs text-neutral-variant-500">
                      Version
                    </span>
                    <span className="text-2xl md:text-3xl font-bold text-primary-900">
                      v{currentVersion.version}
                    </span>
                  </div>
                  <div className="h-12 w-px bg-neutral-200" />
                  <div className="flex flex-col gap-1">
                    <span className="text-xs text-neutral-variant-500">
                      Build Version
                    </span>
                    <span className="text-2xl md:text-3xl  text-primary-950">
                      {currentVersion.buildVersion}
                    </span>
                  </div>
                </div>
                <div className="h-px bg-neutral-200" />
                <div>
                  <span className="text-sm text-neutral-variant-500">
                    Released on{" "}
                  </span>
                  <span className="text-sm font-medium text-neutral-variant-700">
                    {new Date(currentVersion.releaseDate).toLocaleDateString(
                      "en-US",
                      {
                        year: "numeric",
                        month: "long",
                        day: "numeric",
                      }
                    )}
                  </span>
                </div>
              </div>
              {currentVersion.releaseNotesLink && (
                <div className="pt-2 border-t border-neutral-200">
                  <a
                    href={currentVersion.releaseNotesLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm text-primary-600 hover:text-primary-700 font-medium underline inline-flex items-center gap-1"
                  >
                    View Release Notes
                    <svg
                      className="w-4 h-4"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"
                      />
                    </svg>
                  </a>
                </div>
              )}
            </div>
          </SurfaceCard>
        )}

        {/* Version History */}
        <SurfaceCard>
          <SurfaceCard.Title>Version History</SurfaceCard.Title>
          <div className="space-y-4">
            {versionHistory.map((version, index) => (
              <div
                key={version.version}
                className={`pb-4 ${
                  index !== versionHistory.length - 1
                    ? "border-b border-neutral-200"
                    : ""
                }`}
              >
                <div className="flex items-start justify-between gap-4 mb-3">
                  <div className="flex flex-col gap-2">
                    <div className="flex items-center gap-3">
                      <div className="flex flex-col gap-0.5">
                        <span className="text-xs text-neutral-variant-500">
                          Version
                        </span>
                        <span className="text-lg font-bold text-primary-950">
                          v{version.version}
                        </span>
                      </div>
                      <div className="h-8 w-px bg-neutral-200" />
                      <div className="flex flex-col gap-0.5">
                        <span className="text-xs text-neutral-variant-500">
                          Build Version
                        </span>
                        <span className="text-lg font-bold text-primary-950">
                          {version.buildVersion}
                        </span>
                      </div>
                      <span
                        className={`px-2 py-0.5 rounded text-xs font-medium border ${getStatusBadgeColor(
                          version.status
                        )}`}
                      >
                        {version.status}
                      </span>
                    </div>
                    {version.releaseNotesLink && (
                      <a
                        href={version.releaseNotesLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-sm text-primary-600 hover:text-primary-700 font-medium underline inline-flex items-center gap-1 w-fit"
                      >
                        View Release Notes
                        <svg
                          className="w-3.5 h-3.5"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"
                          />
                        </svg>
                      </a>
                    )}
                  </div>
                  <span className="text-sm text-neutral-variant-500 whitespace-nowrap">
                    {new Date(version.releaseDate).toLocaleDateString("en-US", {
                      year: "numeric",
                      month: "short",
                      day: "numeric",
                    })}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </SurfaceCard>
      </div>
    </div>
  );
}

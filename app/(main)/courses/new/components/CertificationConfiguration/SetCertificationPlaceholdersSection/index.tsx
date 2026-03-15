"use client";

import Icon from "@/components/ui/Icon";
import { SectionWithHeader } from "@/components/ui";

type PlaceholderItem = {
  id: string;
  label: string;
  showSettings?: boolean;
};

const PLACEHOLDERS: PlaceholderItem[] = [
  { id: "fullName", label: "{Full Name}" },
  { id: "organisationName", label: "{Organisation Name}" },
  { id: "courseTitle", label: "{Course Title}" },
  { id: "courseCompletedDate", label: "{Course Completed Date}" },
  { id: "signature1", label: "{Signature 1}", showSettings: true },
  { id: "signature2", label: "{Signature 2}", showSettings: true },
];

export function SetCertificationPlaceholdersSection() {
  return (
    <SectionWithHeader
      iconName="file-text"
      title="Set Certification Placeholders"
      subtitle="Drag and drop the placeholder onto the certificate template. Click and move it to adjust its position as needed."
    >
      <div className="flex flex-col gap-6 w-full">
        <div className="flex flex-col md:flex-row gap-7 w-full">
          <div className="flex flex-col gap-2 w-full md:max-w-[320px]">
            {PLACEHOLDERS.map((item) => (
              <div
                key={item.id}
                className="flex h-12 items-center gap-2 rounded-lg border border-primary-200 bg-primary-50 px-2 py-4 text-gray-900"
              >
                <span className="shrink-0 text-primary-500" aria-hidden>
                  <Icon name="grip-vertical" size={24} strokeWidth={1.5} />
                </span>
                <span className="min-w-0 flex-1 truncate px-4 text-sm font-medium">
                  {item.label}
                </span>
                {item.showSettings && (
                  <span className="shrink-0 text-primary-500" aria-hidden>
                    <Icon name="settings" size={20} strokeWidth={1.5} />
                  </span>
                )}
              </div>
            ))}
          </div>
          <div className="min-h-[360px] flex-1 rounded-lg border border-dashed border-gray-300 bg-gray-50 flex items-center justify-center text-gray-500 text-sm">
            Certificate template placeholder
          </div>
        </div>
      </div>
    </SectionWithHeader>
  );
}

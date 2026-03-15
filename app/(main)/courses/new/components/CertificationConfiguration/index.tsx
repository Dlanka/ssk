"use client";

import { CertificationSettingsSection } from "./CertificationSettingsSection";
import { SetCertificationPlaceholdersSection } from "./SetCertificationPlaceholdersSection";

export function CertificationConfiguration() {
  return (
    <div className="flex flex-col gap-6">
      <CertificationSettingsSection />
      <SetCertificationPlaceholdersSection />
    </div>
  );
}

export { CertificationSettingsSection } from "./CertificationSettingsSection";
export { SetCertificationPlaceholdersSection } from "./SetCertificationPlaceholdersSection";

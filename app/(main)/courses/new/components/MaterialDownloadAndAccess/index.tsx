"use client";

import { SwitchController } from "@/components/ui/Form";
import { LabeledControlRow, SectionWithHeader } from "@/components/ui";
import { useFormContext } from "react-hook-form";
import type { MaterialDownloadFormData } from "../../schemas/material-download.schema";

export function MaterialDownloadAndAccess() {
  const {
    formState: { errors },
  } = useFormContext<MaterialDownloadFormData>();

  return (
    <SectionWithHeader
      iconName="monitor-down"
      title="Material Download & Access"
    >
      <div className="flex flex-col gap-4 max-w-[500px]">
        <LabeledControlRow
          label="Allow Resource Downloads"
          required
          errorMessage={errors.allowResourceDownloads?.message}
        >
          <SwitchController<MaterialDownloadFormData>
            name="allowResourceDownloads"
            yesLabel="Yes"
            noLabel="No"
          />
        </LabeledControlRow>
        <LabeledControlRow
          label="Allow Download All"
          errorMessage={errors.allowDownloadAll?.message}
        >
          <SwitchController<MaterialDownloadFormData>
            name="allowDownloadAll"
            yesLabel="Yes"
            noLabel="No"
          />
        </LabeledControlRow>
      </div>
    </SectionWithHeader>
  );
}

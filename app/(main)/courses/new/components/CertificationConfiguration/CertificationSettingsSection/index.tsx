"use client";

import {
  FileUpload,
  FromGroup,
  SelectField,
  SwitchController,
} from "@/components/ui/Form";
import { LabeledControlRow, SectionWithHeader } from "@/components/ui";
import { Controller, useFormContext } from "react-hook-form";
import type { CertificationConfigurationFormData } from "../../../schemas/certification-configuration.schema";
import { certificateValidityOptions } from "../../../schemas/certification-configuration.schema";

export function CertificationSettingsSection() {
  const {
    control,
    register,
    watch,
    setValue,
    formState: { errors },
  } = useFormContext<CertificationConfigurationFormData>();

  const certificationEnabled = watch("certificationEnabled");

  return (
    <SectionWithHeader iconName="shield" title="Certification Configuration">
      <div className="flex flex-col gap-6 w-full">
        <div className="flex flex-col md:flex-row gap-6 w-full md:items-stretch">
          <div className="flex flex-1 flex-col gap-6 min-h-0">
            <div className="flex flex-col gap-6 max-w-[400px]">
              <LabeledControlRow
                label="Certification Enabled"
                required
                errorMessage={errors.certificationEnabled?.message}
              >
                <SwitchController<CertificationConfigurationFormData>
                  name="certificationEnabled"
                  yesLabel="Yes"
                  noLabel="No"
                />
              </LabeledControlRow>

              <LabeledControlRow
                label="Certificate Type"
                required
                errorMessage={errors.certificateTypeDigital?.message}
              >
                <SwitchController<CertificationConfigurationFormData>
                  name="certificateTypeDigital"
                  yesLabel="Yes"
                  noLabel="No"
                />
              </LabeledControlRow>
            </div>
            <FromGroup
              label="Certificate Validity Period"
              errorMessage={errors.certificateValidityPeriod?.message}
            >
              <SelectField
                {...register("certificateValidityPeriod")}
                aria-invalid={!!errors.certificateValidityPeriod}
                disabled={!certificationEnabled}
                options={certificateValidityOptions.map((o) => ({
                  value: o.value,
                  label: o.label,
                }))}
                className="w-full"
              />
            </FromGroup>
          </div>

          <div className="flex flex-1 flex-col gap-2 min-w-0 min-h-0 md:h-full">
            <div className="flex flex-1 flex-col min-h-0 gap-2">
              <p className="text-primary-950 text-sm font-medium shrink-0">
                Upload Certificate
              </p>
              <div className="flex-1 min-h-0 flex flex-col">
                <Controller
                  name="certificateFileBase64"
                  control={control}
                  render={() => (
                    <FileUpload
                      accept="image/svg+xml,image/png,image/jpeg,image/jpg,image/gif"
                      formatHint="SVG, PNG, JPG, GIF"
                      dimensionHint="(800px x 800px)"
                      disabled={!certificationEnabled}
                      onFiles={(files) => {
                        const first = files[0];
                        if (first)
                          setValue("certificateFileBase64", first.base64);
                      }}
                      aria-label="Upload certificate image"
                      className="h-full min-h-[140px] max-h-[140px]"
                    />
                  )}
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </SectionWithHeader>
  );
}

import { z } from "zod";

export const certificateValidityOptions = [
  { value: "", label: "Select certificate validity period" },
  { value: "unlimited", label: "Unlimited" },
  { value: "6", label: "6 months" },
  { value: "12", label: "12 months" },
  { value: "24", label: "24 months" },
  { value: "custom", label: "Custom" },
] as const;

export const certificationConfigurationSchema = z.object({
  certificationEnabled: z.boolean(),
  certificateTypeDigital: z.boolean(), // true = Digital, false = Printed
  certificateValidityPeriod: z.string().optional(),
  certificateFileBase64: z.string().optional(),
});

export type CertificationConfigurationFormData = z.infer<
  typeof certificationConfigurationSchema
>;

export const defaultCertificationConfigurationValues: CertificationConfigurationFormData =
  {
    certificationEnabled: false,
    certificateTypeDigital: true,
    certificateValidityPeriod: "",
    certificateFileBase64: undefined,
  };

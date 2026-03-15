import { z } from "zod";

export const materialDownloadSchema = z.object({
  allowResourceDownloads: z.boolean(),
  allowDownloadAll: z.boolean(),
});

export type MaterialDownloadFormData = z.infer<typeof materialDownloadSchema>;

export const defaultMaterialDownloadValues: MaterialDownloadFormData = {
  allowResourceDownloads: false,
  allowDownloadAll: false,
};

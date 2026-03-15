import { z } from "zod";

function hasRichTextContent(html: string): boolean {
  if (!html || typeof html !== "string") return false;
  const stripped = html.replace(/<[^>]*>/g, "").trim();
  return stripped.length > 0;
}

export const addModuleSchema = z.object({
  moduleTitle: z.string().min(1, "Module title is required"),
  moduleDescription: z
    .string()
    .refine(hasRichTextContent, "Module description is required"),
});

export type AddModuleFormData = z.infer<typeof addModuleSchema>;

export const defaultAddModuleValues: AddModuleFormData = {
  moduleTitle: "",
  moduleDescription: "",
};

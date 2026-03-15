import { z } from "zod";

export const deliveryOwnershipTypeEnum = z.enum([
  "organization",
  "instructor-led",
]);
export type DeliveryOwnershipType = z.infer<typeof deliveryOwnershipTypeEnum>;

export const instructorInfoSchema = z.object({
  deliveryOwnershipType: deliveryOwnershipTypeEnum.default("organization"),

  // Organization course fields
  organizationOwnerName: z.string().optional(),
  organizationOwnerDescription: z.string().optional(),
  organizationOwnerLogo: z.any().optional(),

  // Instructor-led fields
  selectedInstructorIds: z.array(z.string()).default([]),
  primaryInstructorId: z.string().optional(),
});

export type InstructorInformationFormData = z.infer<typeof instructorInfoSchema>;

export const defaultInstructorInformationValues: InstructorInformationFormData = {
  deliveryOwnershipType: "organization",
  organizationOwnerName: "",
  organizationOwnerDescription: "",
  organizationOwnerLogo: undefined,
  selectedInstructorIds: [],
  primaryInstructorId: undefined,
};

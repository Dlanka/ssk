"use client";

import { FormProvider, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { DeliveryOwnershipSection } from "./DeliveryOwnershipSection";
import {
  instructorInfoSchema,
  defaultInstructorInformationValues,
  type InstructorInformationFormData,
} from "../../schemas/instructor-information.schema";

export function InstructorInformation() {
  const form = useForm<InstructorInformationFormData>({
    resolver: zodResolver(instructorInfoSchema),
    defaultValues: defaultInstructorInformationValues,
  });

  return (
    <FormProvider {...form}>
      <DeliveryOwnershipSection />
    </FormProvider>
  );
}

export { DeliveryOwnershipSection } from "./DeliveryOwnershipSection";
export { DeliveryOwnershipTypeCard } from "./DeliveryOwnershipTypeCard";
export { ConnectorArrow } from "./ConnectorArrow";
export { OrganizationOwnerForm } from "./OrganizationOwnerForm";
export { InstructorSelectionPanel } from "./InstructorSelectionPanel";
export { InstructorChip } from "./InstructorChip";
export type { InstructorInformationFormData } from "../../schemas/instructor-information.schema";

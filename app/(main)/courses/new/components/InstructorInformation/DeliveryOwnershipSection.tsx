"use client";

import React, { useEffect, useRef, useState } from "react";
import { SectionWithHeader } from "@/components/ui";
import { useFormContext } from "react-hook-form";
import { DeliveryOwnershipTypeCard } from "./DeliveryOwnershipTypeCard";
import { ConnectorArrow } from "./ConnectorArrow";
import { OrganizationOwnerForm } from "./OrganizationOwnerForm";
import { InstructorSelectionPanel } from "./InstructorSelectionPanel";
import type {
  InstructorInformationFormData,
  DeliveryOwnershipType,
} from "../../schemas/instructor-information.schema";

function useConnectorYPercent(
  isOrganization: boolean,
  card1Ref: React.RefObject<HTMLDivElement | null>,
  card2Ref: React.RefObject<HTMLDivElement | null>,
  wrapperRef: React.RefObject<HTMLDivElement | null>
): { topYPercent: number; centerYPercent: number } {
  const [topYPercent, setTopYPercent] = useState(0);
  const [centerYPercent, setCenterYPercent] = useState(25);

  useEffect(() => {
    const cardRef = isOrganization ? card1Ref : card2Ref;
    if (!cardRef.current || !wrapperRef.current) return;

    const measure = () => {
      if (!cardRef.current || !wrapperRef.current) return;
      const wrapper = wrapperRef.current.getBoundingClientRect();
      const card = cardRef.current.getBoundingClientRect();
      const cardTopY = card.top;
      const cardCenterY = card.top + card.height / 2;
      const topPct = ((cardTopY - wrapper.top) / wrapper.height) * 100;
      const centerPct = ((cardCenterY - wrapper.top) / wrapper.height) * 100;
      setTopYPercent(Math.max(0, Math.min(100, topPct)));
      setCenterYPercent(Math.max(0, Math.min(100, centerPct)));
    };

    measure();
    const wrapperEl = wrapperRef.current;
    const observer = new ResizeObserver(measure);
    observer.observe(wrapperEl);
    return () => observer.disconnect();
  }, [isOrganization, card1Ref, card2Ref, wrapperRef]);

  return { topYPercent, centerYPercent };
}

export function DeliveryOwnershipSection() {
  const { watch, setValue } = useFormContext<InstructorInformationFormData>();
  const card1Ref = useRef<HTMLDivElement>(null);
  const card2Ref = useRef<HTMLDivElement>(null);
  const connectorWrapperRef = useRef<HTMLDivElement>(null);

  const deliveryType = watch("deliveryOwnershipType") ?? "organization";
  const isOrganization = deliveryType === "organization";
  const { topYPercent, centerYPercent } = useConnectorYPercent(
    isOrganization,
    card1Ref,
    card2Ref,
    connectorWrapperRef
  );

  const setDeliveryType = (type: DeliveryOwnershipType) => {
    setValue("deliveryOwnershipType", type, { shouldDirty: true });
  };

  return (
    <SectionWithHeader
      iconName="user-round-cog"
      title="Delivery Ownership"
      className="rounded-lg"
    >
      <div className="flex flex-col gap-5">
        <div className="flex w-full items-start gap-0">
          {/* Left column: ownership type cards */}
          <div className="flex flex-col gap-4 py-0">
            <div ref={card1Ref}>
              <DeliveryOwnershipTypeCard
                type="organization"
                title="Organization Course"
                description="Course is delivered by the organization/HR"
                selected={isOrganization}
                onSelect={() => setDeliveryType("organization")}
              />
            </div>
            <div ref={card2Ref}>
              <DeliveryOwnershipTypeCard
                type="instructor-led"
                title="Instructor-led-Course"
                description="Course is delivered by one or more instructors"
                selected={!isOrganization}
                onSelect={() => setDeliveryType("instructor-led")}
              />
            </div>
          </div>

          {/* Connector + right panel: connector height follows right panel, point aligns to selected card */}
          <div
            ref={connectorWrapperRef}
            className="flex min-w-0 flex-1 items-stretch"
          >
            <ConnectorArrow
              fromOrganizationSelected={isOrganization}
              topYPercent={topYPercent}
              centerYPercent={centerYPercent}
            />
            <div className="flex min-h-0 min-w-0 flex-1 flex-col gap-5 rounded-md bg-gray-50 p-4 shadow-[0px_2px_4px_0px_rgba(0,0,0,0.1),0px_4px_6px_0px_rgba(0,0,0,0.1)]">
              {isOrganization ? (
                <OrganizationOwnerForm />
              ) : (
                <InstructorSelectionPanel />
              )}
            </div>
          </div>
        </div>
      </div>
    </SectionWithHeader>
  );
}

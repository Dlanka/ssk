"use client";
import { useJourneyStartModalStore } from "@/stores/journey-start-modal.store";
import BaseModal from "../../BaseModal";
import { useLearnerProfileStore } from "@/stores/learner-profile.store";
import ModalContent from "./ModalContent";

const JourneyStartModal = () => {
  const isOpen = useJourneyStartModalStore((s) => s.isOpen);
  const close = useJourneyStartModalStore((s) => s.close);
  const learnerProfile = useLearnerProfileStore((s) => s.profile);

  if (!isOpen || !learnerProfile) return null;

  return (
    <BaseModal
      contentClassName="max-w-[850px] p-0"
      visibility={isOpen}
      closeOnOutsideClick={false}
      onClose={close}
      radius="2xl"
    >
      <ModalContent profile={learnerProfile} onClose={close} />
    </BaseModal>
  );
};

export default JourneyStartModal;

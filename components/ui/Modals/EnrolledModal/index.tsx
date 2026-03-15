"use client";

import { useEnrolledModalStore } from "@/stores/enrolled-modal.store";
import BaseModal from "../../BaseModal";
import ModalContent from "./ModalContent";

const EnrolledModal = () => {
  const isOpen = useEnrolledModalStore((s) => s.isOpen);
  const close = useEnrolledModalStore((s) => s.close);
  const courseTitle = useEnrolledModalStore((s) => s.courseTitle);
  const onStartLearning = useEnrolledModalStore((s) => s.onStartLearning);

  if (!isOpen) return null;

  return (
    <BaseModal
      contentClassName="max-w-[589px] p-0 overflow-hidden"
      visibility={isOpen}
      closeOnOutsideClick={false}
      onClose={close}
      radius="2xl"
    >
      <ModalContent
        courseTitle={courseTitle}
        onClose={close}
        onStartLearning={onStartLearning ?? undefined}
      />
    </BaseModal>
  );
};

export default EnrolledModal;

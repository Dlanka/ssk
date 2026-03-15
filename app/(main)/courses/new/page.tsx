"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useForm, FormProvider } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { InnerPageHeader } from "@/components/layout";
import { ROLES } from "@/config/permissions";
import { useAuthStore } from "@/stores/auth.store";
import {
  VerticalStepper,
  type VerticalStepperStep,
  type StepStatusValue,
  Button,
} from "@/components/ui";
import {
  BasicCourseInfo,
  LearningOutcomesAndSkills,
  InstructorInformation,
  CourseStructureAndContent,
  MaterialDownloadAndAccess,
  AssessmentConfiguration,
  CertificationConfiguration,
  ReviewConfiguration,
} from "./components";
import {
  basicCourseInfoSchema,
  defaultBasicCourseInfoValues,
  type BasicCourseInfoFormData,
} from "./schemas/basic-course-info.schema";
import {
  learningOutcomesSchema,
  defaultLearningOutcomesValues,
  type LearningOutcomesFormData,
} from "./schemas/learning-outcomes.schema";
import {
  materialDownloadSchema,
  defaultMaterialDownloadValues,
  type MaterialDownloadFormData,
} from "./schemas/material-download.schema";
import {
  reviewConfigurationSchema,
  defaultReviewConfigurationValues,
  type ReviewConfigurationFormData,
} from "./schemas/review-configuration.schema";
import {
  certificationConfigurationSchema,
  defaultCertificationConfigurationValues,
  type CertificationConfigurationFormData,
} from "./schemas/certification-configuration.schema";
import {
  assessmentConfigurationSchema,
  defaultAssessmentConfigurationValues,
  type AssessmentConfigurationFormData,
} from "./schemas/assessment-configuration.schema";

const ADMIN_ROLE_IDS = [ROLES.SUPER_ADMIN, ROLES.ORG_ADMIN];

function isAdmin(roleIds: number[] | undefined): boolean {
  if (!roleIds?.length) return false;
  return ADMIN_ROLE_IDS.some((id) => roleIds.includes(id));
}

// Tabs from Course Creation doc §6.9.3
const INITIAL_STEPS: VerticalStepperStep[] = [
  { label: "Basic Course Info", status: 1, id: 1 },
  { label: "Learning Outcomes & Skills", status: 1, id: 2 },
  { label: "Instructor Info", status: 0, id: 3 },
  { label: "Assessment Configuration", status: 0, id: 4 },
  { label: "Course Structure & Content", status: 0, id: 5 },
  { label: "Material Download & Access", status: 0, id: 6 },
  { label: "Certification Configuration", status: 0, id: 7 },
  { label: "Review Configuration", status: 0, id: 8 },
];

function updateStepStatus(
  steps: VerticalStepperStep[],
  activeStepId: number
): VerticalStepperStep[] {
  return steps.map((step) => {
    if (step.id < activeStepId)
      return { ...step, status: 2 as StepStatusValue };
    if (step.id === activeStepId)
      return { ...step, status: 1 as StepStatusValue };
    return { ...step, status: 0 as StepStatusValue };
  });
}

export default function CreateCoursePage() {
  const router = useRouter();
  const user = useAuthStore((s) => s.user);
  const [steps, setSteps] = useState<VerticalStepperStep[]>(INITIAL_STEPS);
  const activeStepId = steps.find((s) => s.status === 1)?.id ?? 1;

  const basicCourseInfoForm = useForm<BasicCourseInfoFormData>({
    resolver: zodResolver(basicCourseInfoSchema),
    defaultValues: defaultBasicCourseInfoValues,
  });

  const learningOutcomesForm = useForm<LearningOutcomesFormData>({
    resolver: zodResolver(learningOutcomesSchema),
    defaultValues: defaultLearningOutcomesValues,
  });

  const materialDownloadForm = useForm<MaterialDownloadFormData>({
    resolver: zodResolver(materialDownloadSchema),
    defaultValues: defaultMaterialDownloadValues,
  });

  const certificationConfigurationForm =
    useForm<CertificationConfigurationFormData>({
      resolver: zodResolver(certificationConfigurationSchema),
      defaultValues: defaultCertificationConfigurationValues,
    });

  const reviewConfigurationForm = useForm<ReviewConfigurationFormData>({
    resolver: zodResolver(reviewConfigurationSchema),
    defaultValues: defaultReviewConfigurationValues,
  });

  const assessmentConfigurationForm =
    useForm<AssessmentConfigurationFormData>({
      // zod input type can have optional fields; cast to match form type
      resolver: zodResolver(assessmentConfigurationSchema) as never,
      defaultValues: defaultAssessmentConfigurationValues,
    });

  const goToStep = (stepId: number) => {
    setSteps(updateStepStatus(steps, stepId));
  };

  const handleSaveAndNext = () => {
    if (activeStepId === 1) {
      basicCourseInfoForm.handleSubmit(
        // eslint-disable-next-line @typescript-eslint/no-unused-vars -- data will be used when persist is implemented
        (_data: BasicCourseInfoFormData) => {
          // TODO: persist _data (e.g. to store or API)
          goToStep(2);
        }
      )();
    } else if (activeStepId === 2) {
      learningOutcomesForm.handleSubmit(
        // eslint-disable-next-line @typescript-eslint/no-unused-vars -- data will be used when persist is implemented
        (_data: LearningOutcomesFormData) => {
          // TODO: persist _data (e.g. to store or API)
          goToStep(3);
        }
      )();
    } else if (activeStepId === 3) {
      goToStep(4);
    } else if (activeStepId === 4) {
      assessmentConfigurationForm.handleSubmit(() => {
        goToStep(5);
      })();
    } else if (activeStepId === 6) {
      materialDownloadForm.handleSubmit(
        // eslint-disable-next-line @typescript-eslint/no-unused-vars -- data will be used when persist is implemented
        (_data: MaterialDownloadFormData) => {
          // TODO: persist _data (e.g. to store or API)
          goToStep(7);
        }
      )();
    } else if (activeStepId === 7) {
      certificationConfigurationForm.handleSubmit(
        // eslint-disable-next-line @typescript-eslint/no-unused-vars -- data will be used when persist is implemented
        (_data: CertificationConfigurationFormData) => {
          // TODO: persist _data (e.g. to store or API)
          goToStep(8);
        }
      )();
    } else if (activeStepId === 8) {
      reviewConfigurationForm.handleSubmit(
        // eslint-disable-next-line @typescript-eslint/no-unused-vars -- data will be used when persist is implemented
        (_data: ReviewConfigurationFormData) => {
          // TODO: persist _data (e.g. to store or API)
          goToStep(8);
        }
      )();
    }
  };

  useEffect(() => {
    if (!user?.userId) return;
    if (!isAdmin(user.roles)) {
      router.replace("/");
    }
  }, [user?.userId, user?.roles, router]);

  if (!user?.userId) {
    return null;
  }

  if (!isAdmin(user.roles)) {
    return null;
  }

  return (
    <InnerPageHeader
      title="Create Course"
      onBack={() => router.push("/courses")}
      rootClassName="bg-[#F6F9FE]"
      className="bg-[#F6F9FE]"
    >
      <div className="px-4 md:px-6 min-h-screen w-full space-y-6">
        {/* Header */}
        <div className="flex w-full items-center justify-between">
          <div className="font-semibold text-4xl text-primary-950">
            New course creation
          </div>
          <div className="flex items-center gap-4">
            <Button
              type="button"
              label="Cancel"
              variant="filled"
              shape="rounded"
              tone="neutral-variant"
              size="md"
            />
            <Button
              type="button"
              label="Save and Next"
              variant="filled"
              shape="rounded"
              tone="primary"
              size="md"
              disabled={
                (activeStepId === 1 &&
                  basicCourseInfoForm.formState.isSubmitting) ||
                (activeStepId === 2 &&
                  learningOutcomesForm.formState.isSubmitting) ||
                (activeStepId === 4 &&
                  assessmentConfigurationForm.formState.isSubmitting) ||
                (activeStepId === 6 &&
                  materialDownloadForm.formState.isSubmitting) ||
                (activeStepId === 7 &&
                  certificationConfigurationForm.formState.isSubmitting) ||
                (activeStepId === 8 &&
                  reviewConfigurationForm.formState.isSubmitting)
              }
              onClick={handleSaveAndNext}
            />
          </div>
        </div>

        {/* Body */}
        <div className="flex w-full">
          <div className="w-full md:w-64 shrink-0">
            <VerticalStepper steps={steps} onStepClick={goToStep} />
          </div>
          <div className="flex-1 pl-4 pb-6">
            <div className="flex flex-col gap-6">
              {activeStepId === 1 && (
                <FormProvider {...basicCourseInfoForm}>
                  <BasicCourseInfo />
                </FormProvider>
              )}
              {activeStepId === 2 && (
                <FormProvider {...learningOutcomesForm}>
                  <LearningOutcomesAndSkills />
                </FormProvider>
              )}
              {activeStepId === 3 && <InstructorInformation />}
              {activeStepId === 4 && (
                <FormProvider {...assessmentConfigurationForm}>
                  <AssessmentConfiguration />
                </FormProvider>
              )}
              {activeStepId === 5 && <CourseStructureAndContent />}
              {activeStepId === 6 && (
                <FormProvider {...materialDownloadForm}>
                  <MaterialDownloadAndAccess />
                </FormProvider>
              )}
              {activeStepId === 7 && (
                <FormProvider {...certificationConfigurationForm}>
                  <CertificationConfiguration />
                </FormProvider>
              )}
              {activeStepId === 8 && (
                <FormProvider {...reviewConfigurationForm}>
                  <ReviewConfiguration />
                </FormProvider>
              )}
            </div>
          </div>
        </div>
      </div>
    </InnerPageHeader>
  );
}

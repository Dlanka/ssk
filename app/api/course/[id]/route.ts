import { errorResponse, successResponse } from "@/utils/response";
import { api } from "@/lib/axios";
import type { CourseApiResponse, InstructorSocialLinks } from "@/types/course";

/** Maps mock/raw course data shape to CourseApiResponse (type is unchanged). */
function mapToCourseApiResponse(
  mock: typeof mockCourseData
): CourseApiResponse {
  const ratingBuckets = mock.ratingDistribution.buckets ?? [];
  const byRating = (r: number) =>
    ratingBuckets.find((b) => b.rating === r)?.count ?? 0;

  return {
    title: mock.title,
    description: mock.description,
    instructors: mock.instructors.map((i) => ({
      name: i.instructorName,
      title: i.title ?? "",
      avatarSrc: i.avatarSrc ?? "",
      biography: i.biography ?? [],
      socialLinks: (i.socialLinks ?? []).reduce<InstructorSocialLinks>(
        (acc, link) => {
          const key = link.platform.toLowerCase();
          if (key === "linkedin") acc.linkedin = link.url;
          else if (key === "facebook") acc.facebook = link.url;
          else if (key === "instagram") acc.instagram = link.url;
          return acc;
        },
        {}
      ),
    })),
    metadata: {
      modules: mock.modulesCount ?? mock.courseContent.modulesList?.length ?? 0,
      duration: mock.metadata.duration ?? "",
      learners: mock.metadata.studentCount ?? 0,
      language: mock.metadata.language ?? "",
      dateRange: mock.metadata.dateRange ?? "",
      format: mock.metadata.format ?? "",
    },
    isAssigned: mock.isAssigned,
    rating: mock.rating,
    reviewCount: mock.reviewCount,
    level: mock.level,
    award: mock.award,
    suitableArchetype: mock.suitableArchetype ?? "",
    assessment: {
      assessmentTypes: mock.assessment.assessmentTypes ?? "",
      totalCount: mock.assessment.totalCount ?? 0,
      gradingMethod: mock.assessment.gradingMethod ?? "",
      passCriteria: mock.assessment.passCriteria ?? "",
      attemptsAllowed: mock.assessment.attemptsAllowed ?? "",
      mandatoryIndicator: mock.assessment.mandatoryIndicator ?? "",
    },
    certifications: mock.certificationInfo
      ? {
          availability: mock.certificationInfo.availability ?? "",
          issuedBy: mock.certificationInfo.issuedBy ?? "",
          validity: mock.certificationInfo.validity ?? "",
          downloadable: mock.certificationInfo.downloadable ?? "",
        }
      : { availability: "", issuedBy: "", validity: "", downloadable: "" },
    reviews: (mock.reviews ?? []).map((r) => ({
      id: String(r.reviewId),
      userId: String(r.userId),
      userName: r.userName,
      userAvatar: "",
      rating: r.rating,
      text: r.comment ?? "",
      createdAt: r.createdOn ?? "",
    })),
    ratingDistribution: {
      five: byRating(5),
      four: byRating(4),
      three: byRating(3),
      two: byRating(2),
      one: byRating(1),
    },
    currentUser: {
      id: String(mock.currentUser.userId),
      name: mock.currentUser.name,
      avatar: mock.currentUser.avatar ?? "",
    },
    courseContent: {
      modules: mock.courseContent.modulesList?.length ?? 0,
      lessons:
        mock.courseContent.modulesList?.reduce(
          (sum, m) => sum + (m.lessonCount ?? 0),
          0
        ) ?? 0,
      totalDuration:
        typeof mock.courseContent.totalDuration === "number"
          ? mock.courseContent.totalDuration
          : 0,
      modulesList: (mock.courseContent.modulesList ?? []).map((m) => ({
        id: String(m.moduleId),
        title: m.title,
        description: m.description,
        lessonCount: m.lessonCount ?? 0,
        duration: typeof m.duration === "number" ? m.duration : 0,
        isLocked: m.isLocked ?? false,
        lessons: (m.lessons ?? []).map((l) => ({
          id: String(l.lessonId),
          title: l.title,
          duration: typeof l.duration === "number" ? l.duration : 0,
          isCompleted: false,
          isActive: l.isActive ?? false,
        })),
      })),
    },
    roles: (mock.roles ?? []).map((r) => r.roleName),
    recommendedCourses: (mock.recommendedCourses ?? []).map((c) => ({
      id: String(c.courseId ?? c.id),
      imageUrl: c.imageUrl ?? "",
      imageAlt: c.title ?? "",
      level: c.level ?? "",
      title: c.title,
      description: c.description ?? "",
      lessonCount: c.lessonCount ?? 0,
      duration: c.duration ?? "",
      status: (c.status === "enrolled" ||
      c.status === "assigned" ||
      c.status === "in-progress"
        ? c.status
        : "assigned") as "enrolled" | "assigned" | "in-progress",
    })),
  };
}

export async function GET(
  _: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;

  try {
    const response = await api.get(`/api/courses/${id}/summary-v2`);
    return successResponse(mapToCourseApiResponse(response.data));
  } catch (error) {
    return errorResponse(error);
  }
}

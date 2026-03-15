/**
 * Course content types
 */

export interface Lesson {
  id: string;
  title: string;
  duration: number; // Duration in minutes
  isCompleted: boolean;
  isActive: boolean;
}

export interface Module {
  id: string;
  title: string;
  description?: string;
  lessonCount: number;
  duration: number; // Duration in minutes
  isLocked: boolean;
  lessons: Lesson[];
}

export interface CourseContentAccordionProps {
  modules: Module[];
  onModuleToggle?: (moduleId: string, isExpanded: boolean) => void;
  onLessonClick?: (moduleId: string, lessonId: string) => void;
  defaultExpandedModules?: string[]; // Array of module IDs to expand by default
}

/**
 * Course API response types
 */

export interface InstructorSocialLinks {
  facebook?: string;
  instagram?: string;
  linkedin?: string;
}

export interface CourseInstructor {
  name: string;
  title: string;
  avatarSrc: string;
  biography: string[];
  socialLinks: InstructorSocialLinks;
}

export interface CourseMetadata {
  modules: number;
  duration: string;
  learners: number;
  language: string;
  dateRange: string;
  format: string;
}

export interface CourseAssessment {
  assessmentTypes: string;
  totalCount: number;
  gradingMethod: string;
  passCriteria: string;
  attemptsAllowed: string;
  mandatoryIndicator: string;
}

export interface CourseCertifications {
  availability: string;
  issuedBy: string;
  validity: string;
  downloadable: string;
}

export interface CourseReview {
  id: string;
  userId: string;
  userName: string;
  userAvatar: string;
  rating: number;
  text: string;
  createdAt: string; // ISO 8601 date string
}

export interface RatingDistribution {
  five: number;
  four: number;
  three: number;
  two: number;
  one: number;
}

export interface CourseCurrentUser {
  id: string;
  name: string;
  avatar: string;
}

export interface CourseContentData {
  modules: number;
  lessons: number;
  totalDuration: number; // in minutes
  modulesList: Module[];
}

export type RecommendedCourseStatus = "enrolled" | "assigned" | "in-progress";

export interface RecommendedCourse {
  id: string;
  imageUrl: string;
  imageAlt: string;
  level: string;
  title: string;
  description: string;
  lessonCount: number;
  duration: string;
  status: RecommendedCourseStatus;
}

/** Full course detail API response */
export interface CourseApiResponse {
  title: string;
  description: string;
  instructors: CourseInstructor[];
  metadata: CourseMetadata;
  isAssigned: boolean;
  rating: number;
  reviewCount: number;
  level: string;
  award: string;
  suitableArchetype: string;
  assessment: CourseAssessment;
  certifications: CourseCertifications;
  reviews: CourseReview[];
  ratingDistribution: RatingDistribution;
  currentUser: CourseCurrentUser;
  courseContent: CourseContentData;
  roles: string[];
  recommendedCourses: RecommendedCourse[];
}

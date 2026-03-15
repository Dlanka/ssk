/**
 * Dashboard component types
 */

export interface Task {
  id: string;
  title: string;
  description: string;
  timeRemaining: string; // e.g., "10 minutes remaining"
  date: Date;
  status: "in-progress" | "completed" | "new";
  actionType: "resume" | "watch";
  onAction?: () => void;
}

export interface ThingsToDoProps {
  tasks: Task[];
  className?: string;
}

export interface ProgressBarProps {
  title?: string;
  currentProgress: number; // e.g., 2
  totalProgress: number; // e.g., 10
  label?: string; // e.g., "Courses"
  className?: string;
}

export interface EnergyLevelProps {
  currentValue: number; // e.g., 35 (minutes)
  totalValue: number; // e.g., 60 (minutes)
  unit?: string; // e.g., "min"
  period?: string; // e.g., "1 hour/Week"
  mode?: string; // e.g., "Slow and Steady"
  className?: string;
}

export interface Course {
  courseId: number;
  courseTitle: string;
  courseSubTitle: string;
  duration: string;
  courseSummary: string;
  moduleCount: number;
  lessonCount: number;
  instructionalLevel: string;
  imagePath: string;
  recommendedMinutes: number;
  isCompleted: boolean;
  onClick?: () => void;
}

export interface ResumeCourseProps {
  courses: Course[];
  className?: string;
}

export interface RecommendedCourse extends Course {
  status: "assigned" | "enrolled" | "completed" | "in-progress";
  onClick?: () => void;
}

export interface RecommendedCourseSection {
  title: string;
  courses: Course[];
  showViewMore?: boolean;
  onViewMore?: () => void;
}

export interface RecommendedCoursesProps {
  sections: RecommendedCourseSection[];
  onViewAllCourses?: () => void;
  className?: string;
}

export interface DashboardResponse {
  todo: {
    items: {
      dayOfWeek: number;
      courseId: number;
      courseTitle: string;
      recommendedMinutes: number;
      primarySkill: string;
      skillImpactWeight: number;
      archetypeFitScore: number;
      isCompleted: boolean;
    }[];
  };
  progress: {
    completedSessions: number;
    totalSessions: number;
    percentage: number;
  };
  energy: {
    paceModel: string;
    weeklyTargetMinutes: number;
    completedMinutes: number;
    remainingMinutes: number;
  };
  status: {
    plannedSessions: number;
    completedSessions: number;
    remainingSessions: number;
    enrolledSessions: number;
  };
  resumeCourses: Course[];
  recommendations: {
    courses: Course[];
  };
}

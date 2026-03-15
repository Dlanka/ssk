"use client";

import Banner from "./components/Banner";
import ThingsToDo from "./components/ThingsTodo";
import ProgressBar from "./components/Progressbar";
import EnergyLevel from "./components/EnergyLevel";
import { Task, RecommendedCourse, Course } from "@/types/dashboard";
import StatusSummery from "./components/StatusSummery";
import ResumeCourse from "./components/ResumeCourse";
import RecommendedCourses from "./components/RecommendedCourses";
import { useDashboard } from "./hooks/useDashboard";
import DashboardSkeleton from "./components/DashboardSkeleton";
import { useLayoutLoading } from "@/components/providers/LoadingProvider";

const DashboardPage = () => {
  const mockRecommendedCoursesGoodAt: RecommendedCourse[] = [
    {
      courseId: 1,
      courseTitle: "Advanced JavaScript",
      imagePath:
        "https://images.unsplash.com/photo-1551650975-87deedd944c3?w=400&h=400&fit=crop",
      courseSubTitle: "Advanced JavaScript",
      duration: "5h 20m",
      courseSummary:
        "Deep dive into closures, prototypes, and modern ES6+ features.",
      moduleCount: 22,
      lessonCount: 22,
      instructionalLevel: "Advanced",
      recommendedMinutes: 30,
      isCompleted: true,
      status: "completed",
    },
    {
      courseId: 2,
      courseTitle: "React Design Patterns",
      courseSubTitle:
        "Learn advanced React patterns and best practices for scalable apps.",
      imagePath:
        "https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=400&h=400&fit=crop",
      duration: "3h 45m",
      courseSummary:
        "Learn advanced React patterns and best practices for scalable apps.",
      moduleCount: 16,
      lessonCount: 16,
      instructionalLevel: "Intermediate",
      recommendedMinutes: 30,
      isCompleted: false,
      status: "assigned",
    },
    {
      courseId: 3,
      courseTitle: "Node.js Backend Development",
      imagePath:
        "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=400&h=400&fit=crop",
      courseSubTitle: "Master TypeScript's type system and advanced features.",
      duration: "4h 30m",
      courseSummary: "Master TypeScript's type system and advanced features.",
      moduleCount: 19,
      lessonCount: 19,
      instructionalLevel: "Advanced",
      recommendedMinutes: 30,
      isCompleted: false,
      status: "enrolled",
    },
    {
      courseId: 4,
      courseTitle: "TypeScript Mastery",
      imagePath:
        "https://images.unsplash.com/photo-1551650975-87deedd944c3?w=400&h=400&fit=crop",
      courseSubTitle:
        "Build scalable server-side applications with Node.js and Express.",
      duration: "4h 00m",
      courseSummary:
        "Build scalable server-side applications with Node.js and Express.",
      moduleCount: 17,
      lessonCount: 17,
      instructionalLevel: "Intermediate",
      recommendedMinutes: 30,
      isCompleted: false,
      status: "in-progress",
    },
    {
      courseId: 5,
      courseTitle: "Database Design & Optimization",
      imagePath:
        "https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=400&h=400&fit=crop",
      courseSubTitle:
        "Learn to design efficient databases and optimize query performance.",
      duration: "5h 15m",
      courseSummary:
        "Learn to design efficient databases and optimize query performance.",
      moduleCount: 21,
      lessonCount: 21,
      instructionalLevel: "Advanced",
      recommendedMinutes: 30,
      isCompleted: false,
      status: "assigned",
    },
    {
      courseId: 6,
      courseTitle: "RESTful API Development",
      imagePath:
        "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=400&h=400&fit=crop",
      courseSubTitle: "Design and build robust REST APIs with best practices.",
      duration: "3h 20m",
      courseSummary: "Design and build robust REST APIs with best practices.",
      moduleCount: 14,
      lessonCount: 14,
      instructionalLevel: "Intermediate",
      recommendedMinutes: 30,
      isCompleted: false,
      status: "enrolled",
    },
  ];

  const mockRecommendedCoursesFuture: RecommendedCourse[] = [
    {
      courseId: 1,
      courseTitle: "Introduction to ML",
      imagePath:
        "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=400&h=400&fit=crop",
      courseSubTitle:
        "Introduction to ML algorithms, neural networks, and deep learning.",
      duration: "7h 30m",
      courseSummary:
        "Introduction to ML algorithms, neural networks, and deep learning.",
      moduleCount: 28,
      lessonCount: 28,
      instructionalLevel: "Advanced",
      recommendedMinutes: 30,
      isCompleted: false,
      status: "enrolled",
    },
    {
      courseId: 2,
      courseTitle: "Blockchain Development",
      imagePath:
        "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=400&h=400&fit=crop",
      courseSubTitle:
        "Build decentralized applications using blockchain technology.",
      duration: "6h 15m",
      courseSummary:
        "Build decentralized applications using blockchain technology.",
      moduleCount: 24,
      lessonCount: 24,
      instructionalLevel: "Advanced",
      recommendedMinutes: 30,
      isCompleted: true,
      status: "completed",
    },
    {
      courseId: 3,
      courseTitle: "DevOps & CI/CD",
      imagePath:
        "https://images.unsplash.com/photo-1555949963-aa79dcee981c?w=400&h=400&fit=crop",
      courseSubTitle:
        "Master continuous integration, deployment, and infrastructure automation.",
      duration: "5h 00m",
      courseSummary:
        "Master continuous integration, deployment, and infrastructure automation.",
      moduleCount: 20,
      lessonCount: 20,
      instructionalLevel: "Intermediate",
      recommendedMinutes: 30,
      isCompleted: false,
      status: "in-progress",
    },
    {
      courseId: 4,
      courseTitle: "Cybersecurity Essentials",
      imagePath:
        "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=400&h=400&fit=crop",
      courseSubTitle:
        "Learn to protect systems and networks from security threats.",
      duration: "6h 45m",
      courseSummary:
        "Learn to protect systems and networks from security threats.",
      moduleCount: 26,
      lessonCount: 26,
      instructionalLevel: "Advanced",
      recommendedMinutes: 30,
      isCompleted: false,
      status: "assigned",
    },
    {
      courseId: 5,
      courseTitle: "Mobile App Development",
      imagePath:
        "https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=400&h=400&fit=crop",
      courseSubTitle: "Build native and cross-platform mobile applications.",
      duration: "5h 50m",
      courseSummary: "Build native and cross-platform mobile applications.",
      moduleCount: 23,
      lessonCount: 23,
      instructionalLevel: "Intermediate",
      recommendedMinutes: 30,
      isCompleted: false,
      status: "enrolled",
    },
    {
      courseId: 6,
      courseTitle: "Microservices Architecture",
      imagePath:
        "https://images.unsplash.com/photo-1677442136019-21780ecad995?w=400&h=400&fit=crop",
      courseSubTitle:
        "Design and implement scalable microservices-based systems.",
      duration: "7h 00m",
      courseSummary:
        "Design and implement scalable microservices-based systems.",
      moduleCount: 27,
      lessonCount: 27,
      instructionalLevel: "Advanced",
      recommendedMinutes: 30,
      isCompleted: true,
      status: "completed",
    },
  ];

  // Mock tasks data - replace with real data from API
  const mockTasks: Task[] = [
    {
      id: "1",
      title: "Creative Thinking Basics - Lesson 3",
      description:
        "Continue where you left off and learn how to recognize patterns that improve idea generation.",
      timeRemaining: "10 minutes remaining",
      date: new Date(),
      status: "in-progress",
      actionType: "resume",
      onAction: () => {
        console.log("Resume task 1");
      },
    },
    {
      id: "2",
      title: "Watched: Ideation Techniques (Video)",
      description:
        "Explore various techniques for generating creative ideas and solutions.",
      timeRemaining: "15 minutes remaining",
      date: new Date(),
      status: "completed",
      actionType: "watch",
      onAction: () => {
        console.log("Watch task 2");
      },
    },
    {
      id: "3",
      title: "Design Thinking Workshop",
      description:
        "Learn the fundamentals of design thinking methodology and apply it to real-world problems.",
      timeRemaining: "20 minutes remaining",
      date: new Date(), // Yesterday
      status: "new",
      actionType: "resume",
      onAction: () => {
        console.log("Resume task 3");
      },
    },
  ];

  // Sample data for Resume Course UI (used when API returns no resume courses)
  const sampleResumeCourses: Course[] = [
    {
      courseId: 101,
      courseTitle: "Mindfulness Foundations",
      courseSubTitle: "Build a daily practice",
      duration: "2h 15m",
      courseSummary:
        "Learn core mindfulness techniques and build a sustainable daily practice.",
      moduleCount: 8,
      lessonCount: 24,
      instructionalLevel: "Beginner",
      imagePath: "",
      recommendedMinutes: 15,
      isCompleted: false,
    },
    {
      courseId: 102,
      courseTitle: "Productivity & Focus",
      courseSubTitle: "Work smarter, not harder",
      duration: "3h 45m",
      courseSummary:
        "Time management, deep work, and focus strategies for busy professionals.",
      moduleCount: 12,
      lessonCount: 36,
      instructionalLevel: "Intermediate",
      imagePath: "",
      recommendedMinutes: 20,
      isCompleted: false,
    },
  ];

  const {
    dashboard,
    archetypeProfile,
    isLoading: isDashboardLoading,
  } = useDashboard();
  const { isLoading: isLayoutLoading } = useLayoutLoading();

  const totalMinutes = dashboard?.energy.weeklyTargetMinutes || 0;
  const period = `${Math.floor(totalMinutes / 60)}h ${
    totalMinutes % 60
  }min/Week`;

  if (isLayoutLoading || isDashboardLoading) {
    return <DashboardSkeleton />;
  }

  return (
    <div className="bg-neutral-variant-50 w-full min-h-screen">
      <Banner
        buttonLabel="Explore Your Archetype"
        onButtonClick={() => {
          // Handle button click - can navigate to archetype page or open modal
          console.log("Explore archetype clicked");
        }}
        archetypeProfile={archetypeProfile}
      />

      <div className="relative max-w-7xl mx-auto px-4 md:px-6 lg:px-8 py-6 md:py-8 gap-6 flex flex-wrap">
        {/* <div className="absolute top-0 left-0 w-full h-full bg-red-500 z-20 backdrop-blur-md"></div> */}
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-y-6 gap-x-0 lg:gap-x-6 lg:gap-y-6">
          {/* Left Column - Full width on mobile, 2 columns on desktop */}
          <div className="lg:col-span-3">
            <ThingsToDo tasks={mockTasks} />
          </div>

          {/* Right Column - Sidebar on desktop */}
          <div className="space-y-6 col-span-2 ">
            <ProgressBar
              title="Your Progress"
              currentProgress={dashboard?.progress.completedSessions || 0}
              totalProgress={dashboard?.progress.totalSessions || 0}
              label="Courses"
            />
            <EnergyLevel
              currentValue={dashboard?.energy.completedMinutes || 0}
              totalValue={dashboard?.energy.weeklyTargetMinutes || 0}
              unit="min"
              period={period}
              mode={dashboard?.energy.paceModel || "Slow and Steady"}
            />
          </div>
        </div>

        <StatusSummery status={dashboard?.status} />

        <ResumeCourse courses={dashboard?.resumeCourses || []} />

        {/* Recommendations Section */}
        <RecommendedCourses
          sections={[
            {
              title: "Courses for Your Archetype",
              courses: dashboard?.recommendations.courses || [],
              showViewMore: true,
              onViewMore: () => {
                console.log("View more archetype courses clicked");
              },
            },
            {
              title: "Courses Based on What You're Good",
              courses: mockRecommendedCoursesGoodAt,
              showViewMore: true,
              onViewMore: () => {
                console.log("View more good at courses clicked");
              },
            },
            {
              title: "Courses Based on Your Future",
              courses: mockRecommendedCoursesFuture,
              showViewMore: true,
              onViewMore: () => {
                console.log("View more future courses clicked");
              },
            },
          ]}
          onViewAllCourses={() => {
            console.log("View all courses clicked");
          }}
        />
      </div>
    </div>
  );
};

export default DashboardPage;

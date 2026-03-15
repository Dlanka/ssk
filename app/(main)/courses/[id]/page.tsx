"use client";

import { useParams } from "next/navigation";
import CourseBanner from "./components/CourseBanner";
import CourseInfoBar from "./components/CourseInfoBar";
import CourseOverview from "./components/CourseOverview";
import CourseInstructors from "./components/CourseInstructors";
import CourseContent from "./components/CourseContent";
import CourseRoles from "./components/CourseRoles";
import CourseRecommendations from "./components/CourseRecommendations";
import InfoSection from "./components/InfoSection";
import CourseSkeleton from "./components/CourseSkeleton";
import { Reviews } from "@/components/ui/Reviews";
import { Button, EnrolledModal } from "@/components/ui";
import { InnerPageHeader } from "@/components/layout";
import { useEnrolledModalStore } from "@/stores/enrolled-modal.store";
import { useCourse } from "./hooks/useCourse";

export default function Page() {
  const params = useParams();
  const courseId = params?.id as string | undefined;
  const { data: courseData, isLoading, isError, error } = useCourse(courseId);
  const handleOpenEnrolledModal = useEnrolledModalStore((s) => s.open);

  if (!courseId) {
    return (
      <div className="flex min-h-[50vh] items-center justify-center text-neutral-600">
        Course not found
      </div>
    );
  }

  if (isLoading) {
    return <CourseSkeleton />;
  }

  if (isError || !courseData) {
    return (
      <div className="flex min-h-[50vh] items-center justify-center text-red-600">
        {error?.message ?? "Failed to load course"}
      </div>
    );
  }

  const handlePlayIntro = () => {
    // TODO: Implement play intro functionality
    console.log("Play intro clicked");
  };

  const handleEnroll = () => {
    handleOpenEnrolledModal(courseData.title, () => {
      console.log("Start learning clicked");
    });
  };

  const handleAddReview = (text: string) => {
    // TODO: Implement add review API call
    console.log("Adding review:", text);
    // await addReviewAPI({ text, rating: 5, courseId: courseData.id });
  };

  const handleEditReview = (reviewId: string, text: string) => {
    // TODO: Implement edit review API call
    console.log("Editing review:", reviewId, text);
    // await updateReviewAPI(reviewId, { text });
  };

  const handleDeleteReview = (reviewId: string) => {
    // TODO: Implement delete review API call with confirmation
    if (confirm("Are you sure you want to delete this review?")) {
      console.log("Deleting review:", reviewId);
      // await deleteReviewAPI(reviewId);
    }
  };

  const handleViewMore = () => {
    // TODO: Implement load more reviews
    console.log("Loading more reviews...");
    // await loadMoreReviewsAPI();
  };

  const handleModuleToggle = (moduleId: string, isExpanded: boolean) => {
    // TODO: Implement module toggle tracking
    console.log(`Module ${moduleId} ${isExpanded ? "expanded" : "collapsed"}`);
  };

  const handleLessonClick = (moduleId: string, lessonId: string) => {
    // TODO: Implement lesson navigation
    console.log(`Lesson ${lessonId} clicked in module ${moduleId}`);
    // Navigate to lesson page or open lesson player
  };

  const handleMaterialsClick = () => {
    // TODO: Implement materials download
    console.log("Materials download clicked");
    // Trigger materials download
  };

  const handleViewMoreRecommendations = () => {
    // TODO: Implement view more recommendations
    console.log("View more recommendations clicked");
    // Navigate to recommendations page or load more
  };

  return (
    <InnerPageHeader
      title={courseData.title}
      actions={
        <Button
          label="MANAGE THIS COURSE"
          variant="filled"
          tone="primary"
          shape="rounded"
          size="md"
          className="text-xs font-bold uppercase tracking-wide"
        />
      }
    >
      <div className="relative bg-neutral-50">
        {/* Course Banner */}
        <CourseBanner
          title={courseData.title}
          description={courseData.description}
          instructors={courseData.instructors}
          metadata={courseData.metadata}
          isAssigned={courseData.isAssigned}
          onPlayIntro={handlePlayIntro}
        />

        <div className="max-w-7xl mx-auto px-4 md:px-6 z-10 relative">
          {/* Course Info Bar Container */}
          <div className="w-full -mt-12 z-1 relative">
            <CourseInfoBar
              rating={courseData.rating}
              reviewCount={courseData.reviewCount}
              level={courseData.level}
              award={courseData.award}
              suitableArchetype={courseData.suitableArchetype}
              onEnroll={handleEnroll}
            />
          </div>
        </div>

        {/* Course Overview Section */}
        <div className="relative pt-10 md:pt-12">
          <div className="max-w-7xl mx-auto px-4 md:px-6 ">
            <CourseOverview
            // learningPoints={courseData.learningPoints}
            // skills={courseData.skills}
            // outcomes={courseData.outcomes}
            />
          </div>
        </div>

        {/* Course Instructors Section */}
        <div className="relative py-10 md:py-12 bg-white">
          <div className="max-w-7xl mx-auto px-4 md:px-6 ">
            <div className="grid grid-cols-1 lg:grid-cols-7 gap-x-4 lg:gap-x-6">
              {/* left column */}
              <div className="lg:col-span-4 xl:col-span-5 space-y-10">
                {/* Course Content Section */}
                <CourseContent
                  modules={courseData.courseContent.modules}
                  lessons={courseData.courseContent.lessons}
                  totalDuration={courseData.courseContent.totalDuration}
                  modulesList={courseData.courseContent.modulesList}
                  onModuleToggle={handleModuleToggle}
                  onLessonClick={handleLessonClick}
                />

                {/* Course Roles Section - Mobile View */}
                <div className="lg:hidden">
                  <CourseRoles roles={courseData.roles} />
                </div>

                <CourseInstructors instructors={courseData.instructors} />

                {/* Assessment Section */}
                <InfoSection
                  title="Assessment"
                  items={[
                    {
                      icon: "file-text",
                      label: "Assessment Types",
                      value: courseData.assessment.assessmentTypes,
                    },
                    {
                      icon: "files",
                      label: "Total Assessments Count",
                      value: courseData.assessment.totalCount,
                    },
                    {
                      icon: "bar-chart",
                      label: "Grading Method",
                      value: courseData.assessment.gradingMethod,
                    },
                    {
                      icon: "user-star",
                      label: "Pass Criteria",
                      value: courseData.assessment.passCriteria,
                    },
                    {
                      icon: "refresh-cw",
                      label: "Attempts Allowed",
                      value: courseData.assessment.attemptsAllowed,
                    },
                    {
                      icon: "shield",
                      label: "Mandatory Indicator",
                      value: courseData.assessment.mandatoryIndicator,
                    },
                  ]}
                />

                {/* Certifications Section */}
                <InfoSection
                  title="Certifications"
                  items={[
                    {
                      icon: "square-check",
                      label: "Certificate Availability",
                      value: courseData.certifications.availability,
                    },
                    {
                      icon: "graduation-cap",
                      label: "Issued By",
                      value: courseData.certifications.issuedBy,
                    },
                    {
                      icon: "calendar-days",
                      label: "Certificate Validity",
                      value: courseData.certifications.validity,
                    },
                    {
                      icon: "download",
                      label: "Certificate Downloadable",
                      value: courseData.certifications.downloadable,
                    },
                  ]}
                />

                {/* Recommended Courses Section - Mobile View */}
                <div className="lg:hidden">
                  <CourseRecommendations
                    courses={courseData.recommendedCourses}
                    onViewMore={handleViewMoreRecommendations}
                  />
                </div>

                {/* Reviews Section */}
                <Reviews
                  reviews={courseData.reviews}
                  overallRating={courseData.rating}
                  totalReviews={courseData.reviewCount}
                  ratingDistribution={courseData.ratingDistribution}
                  currentUser={courseData.currentUser}
                  onAddReview={handleAddReview}
                  onEditReview={handleEditReview}
                  onDeleteReview={handleDeleteReview}
                  onViewMore={handleViewMore}
                  showViewMore={
                    courseData.reviews.length < courseData.reviewCount
                  }
                  isLoading={false}
                />
              </div>

              {/* Desktop View */}
              {/* right column */}
              <div className="hidden lg:block lg:col-span-3 xl:col-span-2">
                <div className="space-y-6">
                  {/* Course Roles Section */}
                  <div className="mt-1.5">
                    <CourseRoles roles={courseData.roles} />
                  </div>

                  {/* Course Recommendations Section */}
                  <CourseRecommendations
                    courses={courseData.recommendedCourses}
                    onViewMore={handleViewMoreRecommendations}
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <EnrolledModal />
    </InnerPageHeader>
  );
}

import React from "react";
import { SurfaceCard, StatusCard } from "@/components/ui";
import { DashboardResponse } from "@/types/dashboard";

const StatusSummery = ({
  status,
}: {
  status?: DashboardResponse["status"] | undefined;
}) => {
  if (!status) {
    return null;
  }

  return (
    <SurfaceCard>
      <SurfaceCard.Header>
        <SurfaceCard.Title>Status Summery</SurfaceCard.Title>
      </SurfaceCard.Header>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatusCard
          variant="assigned"
          icon="graduation-cap"
          label="Assigned Courses"
          count={status?.plannedSessions || 0}
        />
        <StatusCard
          variant="enrolled"
          icon="handshake"
          label="Enrolled Courses"
          count={status?.enrolledSessions || 0}
        />
        <StatusCard
          variant="in-progress"
          icon="sparkle"
          label="In - Progress Courses"
          count={status?.remainingSessions || 0}
        />
        <StatusCard
          variant="completed"
          icon="circle-check"
          label="Completed Courses"
          count={status?.completedSessions || 0}
        />
      </div>
    </SurfaceCard>
  );
};

export default StatusSummery;

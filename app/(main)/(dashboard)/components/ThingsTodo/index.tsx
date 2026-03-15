"use client";

import React, { useMemo } from "react";
import { format, isToday, isYesterday } from "date-fns";
import { thingsToDo } from "./things-to-do.tv";
import { ThingsToDoProps } from "@/types/dashboard";
import TaskItem from "./TaskItem";
import { SurfaceCard } from "@/components/ui";

const ThingsToDo: React.FC<ThingsToDoProps> = ({ tasks }) => {
  const { taskList, dateGroup } = thingsToDo();

  // Group tasks by date
  const groupedTasks = useMemo(() => {
    return tasks.reduce((groups, task) => {
      const taskDate = new Date(task.date);

      let label: string;
      if (isToday(taskDate)) {
        label = `Today ${format(taskDate, "MMM d")}`;
      } else if (isYesterday(taskDate)) {
        label = `Yesterday ${format(taskDate, "MMM d")}`;
      } else {
        label = format(taskDate, "MMMM d");
      }

      if (!groups[label]) {
        groups[label] = [];
      }
      groups[label].push(task);
      return groups;
    }, {} as Record<string, typeof tasks>);
  }, [tasks]);

  return (
    <SurfaceCard>
      <SurfaceCard.Header>
        <SurfaceCard.Title>Things to do</SurfaceCard.Title>
      </SurfaceCard.Header>

      <div className={taskList()}>
        {Object.entries(groupedTasks).map(([dateLabelText, dateTasks]) => (
          <div key={dateLabelText} className={dateGroup()}>
            {dateTasks.map((task) => (
              <TaskItem
                key={task.id}
                task={task}
                dateLabelText={dateLabelText}
              />
            ))}
          </div>
        ))}
      </div>
    </SurfaceCard>
  );
};

export default ThingsToDo;

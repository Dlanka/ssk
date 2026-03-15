"use client";

import React from "react";
import { thingsToDo } from "./things-to-do.tv";
import { Task } from "@/types/dashboard";
import { cn } from "tailwind-variants";
import { Button } from "@/components/ui";

interface TaskItemProps {
  task: Task;
  dateLabelText: string;
}

const TaskItem: React.FC<TaskItemProps> = ({ task, dateLabelText }) => {
  const {
    taskItem,
    taskContent,
    taskTitle,
    taskDescription,
    taskTime,
    dateLabel,
  } = thingsToDo();

  const buttonLabel = task.actionType === "resume" ? "Resume" : "Watch Now";

  return (
    <div className="flex flex-col gap-2">
      <div className={dateLabel()}>{dateLabelText}</div>
      <div className={taskItem()}>
        <div className={taskContent()}>
          <h4 className={taskTitle()}>{task.title}</h4>
          <p className={taskDescription()}>{task.description}</p>
          <p className={taskTime()}>{task.timeRemaining}</p>
        </div>
        <Button
          size="sm"
          shape="rounded"
          label={buttonLabel}
          onClick={task.onAction}
          variant="outlined"
          tone={task.actionType === "resume" ? "primary" : "secondary"}
        />
      </div>
    </div>
  );
};

export default TaskItem;

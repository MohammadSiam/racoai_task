"use client";

import { use, useState } from "react";
import { useProjectTasks, useCreateTask, useUpdateTaskStatus } from "@/lib/hooks/use-tasks";
import { useProject, useUpdateProjectStatus } from "@/lib/hooks/use-projects";
import { PageContainer } from "@/components/layout/page-container";
import { TaskCard } from "@/components/tasks/task-card";
import { TaskForm } from "@/components/tasks/task-form";
import { StatusBadge } from "@/components/shared/status-badge";
import { PageSkeleton } from "@/components/shared/loading-skeleton";
import { EmptyState } from "@/components/shared/empty-state";
import { Button } from "@repo/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@repo/ui/card";
import { AnimatedList } from "@repo/ui/animations";
import { Plus, ListTodo } from "lucide-react";
import { ProjectStatus } from "@repo/shared";

export default function SolverTasksPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const { data: project, isLoading: projectLoading } = useProject(id);
  const { data: tasks, isLoading: tasksLoading } = useProjectTasks(id);
  const createTask = useCreateTask();
  const updateStatus = useUpdateProjectStatus();
  const [showForm, setShowForm] = useState(false);

  if (projectLoading || tasksLoading) return <PageSkeleton />;

  return (
    <PageContainer
      title={project?.title || "Tasks"}
      description="Manage tasks for this project"
      action={
        <div className="flex gap-2">
          {project?.status === ProjectStatus.ASSIGNED && (
            <Button
              variant="outline"
              onClick={() => updateStatus.mutate({ id, status: ProjectStatus.IN_PROGRESS })}
            >
              Start Project
            </Button>
          )}
          <Button onClick={() => setShowForm(!showForm)}>
            <Plus className="h-4 w-4 mr-2" /> New Task
          </Button>
        </div>
      }
    >
      <div className="flex items-center gap-2 mb-4">
        <StatusBadge status={project?.status || ""} />
      </div>

      {showForm && (
        <Card className="mb-6">
          <CardHeader>
            <CardTitle className="text-base">New Task</CardTitle>
          </CardHeader>
          <CardContent>
            <TaskForm
              onSubmit={(data) =>
                createTask.mutate(
                  { projectId: id, ...data } as Record<string, unknown> & { projectId: string },
                  { onSuccess: () => setShowForm(false) },
                )
              }
              isLoading={createTask.isPending}
              onCancel={() => setShowForm(false)}
            />
          </CardContent>
        </Card>
      )}

      {tasks?.length ? (
        <AnimatedList>
          <div className="space-y-2">
            {tasks.map((task: any) => (
              <TaskCard
                key={task.id}
                task={task}
                href={`/solver/projects/${id}/tasks/${task.id}`}
              />
            ))}
          </div>
        </AnimatedList>
      ) : (
        <EmptyState title="No tasks yet" description="Create tasks to organize your work." icon={ListTodo} />
      )}
    </PageContainer>
  );
}

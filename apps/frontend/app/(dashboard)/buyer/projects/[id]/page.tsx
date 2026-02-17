"use client";

import { use } from "react";
import { useProject, useAssignProject, useUpdateProjectStatus } from "@/lib/hooks/use-projects";
import { useProjectRequests, useAcceptRequest, useRejectRequest } from "@/lib/hooks/use-requests";
import { useProjectTasks } from "@/lib/hooks/use-tasks";
import { PageContainer } from "@/components/layout/page-container";
import { RequestList } from "@/components/projects/request-list";
import { TaskCard } from "@/components/tasks/task-card";
import { StatusBadge } from "@/components/shared/status-badge";
import { PageSkeleton } from "@/components/shared/loading-skeleton";
import { EmptyState } from "@/components/shared/empty-state";
import { Card, CardContent, CardHeader, CardTitle } from "@repo/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@repo/ui/tabs";
import { Button } from "@repo/ui/button";
import { AnimatedList } from "@repo/ui/animations";
import { DollarSign, Calendar, User, ListTodo } from "lucide-react";
import { format } from "date-fns";
import { ProjectStatus } from "@repo/shared";

export default function BuyerProjectDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const { data: project, isLoading } = useProject(id);
  const { data: requests } = useProjectRequests(id);
  const { data: tasks } = useProjectTasks(id);
  const assignProject = useAssignProject();
  const acceptRequest = useAcceptRequest();
  const rejectRequest = useRejectRequest();
  const updateStatus = useUpdateProjectStatus();

  if (isLoading) return <PageSkeleton />;
  if (!project) return <EmptyState title="Project not found" />;

  return (
    <PageContainer title={project.title}>
      <div className="flex items-center gap-3 mb-6">
        <StatusBadge status={project.status} />
        <span className="flex items-center gap-1 text-sm text-muted-foreground">
          <DollarSign className="h-4 w-4" />${Number(project.budget).toLocaleString()}
        </span>
        {project.deadline && (
          <span className="flex items-center gap-1 text-sm text-muted-foreground">
            <Calendar className="h-4 w-4" />{format(new Date(project.deadline), "MMM d, yyyy")}
          </span>
        )}
        {project.assignedSolver && (
          <span className="flex items-center gap-1 text-sm text-muted-foreground">
            <User className="h-4 w-4" />
            {project.assignedSolver.firstName} {project.assignedSolver.lastName}
          </span>
        )}
      </div>

      {project.status === ProjectStatus.ASSIGNED && (
        <Button
          className="mb-4"
          onClick={() => updateStatus.mutate({ id, status: ProjectStatus.IN_PROGRESS })}
        >
          Start Project
        </Button>
      )}
      {project.status === ProjectStatus.IN_PROGRESS && (
        <Button
          className="mb-4"
          onClick={() => updateStatus.mutate({ id, status: ProjectStatus.COMPLETED })}
        >
          Mark Completed
        </Button>
      )}

      <Tabs defaultValue="overview">
        <TabsList>
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="requests">Requests ({requests?.length || 0})</TabsTrigger>
          <TabsTrigger value="tasks">Tasks ({tasks?.length || 0})</TabsTrigger>
        </TabsList>
        <TabsContent value="overview" className="mt-4">
          <Card>
            <CardContent className="pt-6">
              <p className="whitespace-pre-wrap">{project.description}</p>
            </CardContent>
          </Card>
        </TabsContent>
        <TabsContent value="requests" className="mt-4">
          {requests?.length ? (
            <RequestList
              requests={requests}
              isBuyer
              onAccept={(requestId, solverId) => {
                acceptRequest.mutate(
                  { projectId: id, requestId },
                  {
                    onSuccess: () => {
                      assignProject.mutate({ id, solverId });
                    },
                  },
                );
              }}
              onReject={(requestId) => rejectRequest.mutate({ projectId: id, requestId })}
            />
          ) : (
            <EmptyState title="No requests yet" description="Solvers haven't requested this project yet." />
          )}
        </TabsContent>
        <TabsContent value="tasks" className="mt-4">
          {tasks?.length ? (
            <AnimatedList>
              <div className="space-y-2">
                {tasks.map((task: any) => (
                  <TaskCard
                    key={task.id}
                    task={task}
                    href={`/buyer/projects/${id}/tasks/${task.id}`}
                  />
                ))}
              </div>
            </AnimatedList>
          ) : (
            <EmptyState title="No tasks yet" description="Tasks will appear once the solver creates them." icon={ListTodo} />
          )}
        </TabsContent>
      </Tabs>
    </PageContainer>
  );
}

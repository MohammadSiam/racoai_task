"use client";

import { use } from "react";
import { useTask, useUpdateTaskStatus } from "@/lib/hooks/use-tasks";
import { useTaskSubmissions, useCreateSubmission, useReviewSubmission, getDownloadUrl } from "@/lib/hooks/use-submissions";
import { PageContainer } from "@/components/layout/page-container";
import { StatusBadge } from "@/components/shared/status-badge";
import { FileUpload } from "@/components/submissions/file-upload";
import { SubmissionReview } from "@/components/submissions/submission-review";
import { PageSkeleton } from "@/components/shared/loading-skeleton";
import { EmptyState } from "@/components/shared/empty-state";
import { Card, CardContent, CardHeader, CardTitle } from "@repo/ui/card";
import { Button } from "@repo/ui/button";
import { TaskStatus } from "@repo/shared";

export default function SolverTaskDetailPage({
  params,
}: {
  params: Promise<{ id: string; taskId: string }>;
}) {
  const { id, taskId } = use(params);
  const { data: task, isLoading } = useTask(id, taskId);
  const { data: submissions } = useTaskSubmissions(taskId);
  const createSubmission = useCreateSubmission();
  const updateTaskStatus = useUpdateTaskStatus();

  if (isLoading) return <PageSkeleton />;
  if (!task) return <EmptyState title="Task not found" />;

  return (
    <PageContainer title={task.title}>
      <div className="flex items-center gap-2 mb-4">
        <StatusBadge status={task.status} />
        {task.status === TaskStatus.TODO && (
          <Button
            size="sm"
            variant="outline"
            onClick={() =>
              updateTaskStatus.mutate({ projectId: id, taskId, status: TaskStatus.IN_PROGRESS })
            }
          >
            Start Working
          </Button>
        )}
      </div>

      <Card className="mb-6">
        <CardHeader>
          <CardTitle className="text-base">Description</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-sm whitespace-pre-wrap">{task.description || "No description"}</p>
        </CardContent>
      </Card>

      {(task.status === TaskStatus.IN_PROGRESS || task.status === TaskStatus.REJECTED) && (
        <Card className="mb-6">
          <CardHeader>
            <CardTitle className="text-base">Submit Work</CardTitle>
          </CardHeader>
          <CardContent>
            <FileUpload
              onSubmit={(file, notes) =>
                createSubmission.mutate({ taskId, file, notes })
              }
              isLoading={createSubmission.isPending}
            />
          </CardContent>
        </Card>
      )}

      <h3 className="text-lg font-semibold mb-3">Submissions</h3>
      {submissions?.length ? (
        <SubmissionReview
          submissions={submissions}
          taskId={taskId}
          onDownload={(subId) => window.open(getDownloadUrl(taskId, subId), "_blank")}
        />
      ) : (
        <EmptyState title="No submissions" description="Upload a ZIP file to submit your work." />
      )}
    </PageContainer>
  );
}

"use client";

import { use } from "react";
import { useTask } from "@/lib/hooks/use-tasks";
import { useTaskSubmissions, useReviewSubmission, getDownloadUrl } from "@/lib/hooks/use-submissions";
import { PageContainer } from "@/components/layout/page-container";
import { StatusBadge } from "@/components/shared/status-badge";
import { SubmissionReview } from "@/components/submissions/submission-review";
import { PageSkeleton } from "@/components/shared/loading-skeleton";
import { EmptyState } from "@/components/shared/empty-state";
import { Card, CardContent, CardHeader, CardTitle } from "@repo/ui/card";

export default function BuyerTaskDetailPage({
  params,
}: {
  params: Promise<{ id: string; taskId: string }>;
}) {
  const { id, taskId } = use(params);
  const { data: task, isLoading } = useTask(id, taskId);
  const { data: submissions } = useTaskSubmissions(taskId);
  const reviewSubmission = useReviewSubmission();

  if (isLoading) return <PageSkeleton />;
  if (!task) return <EmptyState title="Task not found" />;

  return (
    <PageContainer title={task.title}>
      <div className="flex items-center gap-2 mb-4">
        <StatusBadge status={task.status} />
      </div>

      <Card className="mb-6">
        <CardHeader>
          <CardTitle className="text-base">Description</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-sm whitespace-pre-wrap">{task.description || "No description"}</p>
        </CardContent>
      </Card>

      <h3 className="text-lg font-semibold mb-3">Submissions</h3>
      {submissions?.length ? (
        <SubmissionReview
          submissions={submissions}
          isBuyer
          taskId={taskId}
          onDownload={(subId) => window.open(getDownloadUrl(taskId, subId), "_blank")}
          onReview={(subId, status, notes) =>
            reviewSubmission.mutate({ taskId, submissionId: subId, status, reviewNotes: notes })
          }
        />
      ) : (
        <EmptyState title="No submissions" description="The solver hasn't submitted any work yet." />
      )}
    </PageContainer>
  );
}

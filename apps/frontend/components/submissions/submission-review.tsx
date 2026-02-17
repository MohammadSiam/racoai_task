"use client";

import { useState } from "react";
import { Button } from "@repo/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@repo/ui/card";
import { Textarea } from "@repo/ui/textarea";
import { Label } from "@repo/ui/label";
import { StatusBadge } from "@/components/shared/status-badge";
import { AnimatedList } from "@repo/ui/animations";
import { Download, Check, X, FileArchive } from "lucide-react";
import { format } from "date-fns";

interface Submission {
  id: string;
  originalFileName: string;
  fileSize: number;
  notes?: string | null;
  status: string;
  reviewNotes?: string | null;
  createdAt: string;
  submittedBy?: { firstName: string; lastName: string };
}

interface SubmissionReviewProps {
  submissions: Submission[];
  isBuyer?: boolean;
  taskId: string;
  onDownload: (submissionId: string) => void;
  onReview?: (submissionId: string, status: string, reviewNotes?: string) => void;
}

export function SubmissionReview({
  submissions,
  isBuyer,
  taskId,
  onDownload,
  onReview,
}: SubmissionReviewProps) {
  const [reviewNotes, setReviewNotes] = useState<Record<string, string>>({});

  return (
    <AnimatedList>
      {submissions.map((sub) => (
        <Card key={sub.id} className="mb-3">
          <CardHeader className="pb-3">
            <div className="flex items-center justify-between">
              <CardTitle className="text-sm flex items-center gap-2">
                <FileArchive className="h-4 w-4" />
                {sub.originalFileName}
              </CardTitle>
              <StatusBadge status={sub.status} />
            </div>
          </CardHeader>
          <CardContent>
            <div className="space-y-2 text-sm">
              <p className="text-muted-foreground">
                {(Number(sub.fileSize) / 1024 / 1024).toFixed(2)} MB
                {sub.submittedBy && ` - by ${sub.submittedBy.firstName} ${sub.submittedBy.lastName}`}
                {" - "}{format(new Date(sub.createdAt), "MMM d, yyyy HH:mm")}
              </p>
              {sub.notes && <p>{sub.notes}</p>}
              {sub.reviewNotes && (
                <p className="text-muted-foreground italic">Review: {sub.reviewNotes}</p>
              )}

              <div className="flex gap-2 pt-2">
                <Button size="sm" variant="outline" onClick={() => onDownload(sub.id)}>
                  <Download className="h-4 w-4 mr-1" /> Download
                </Button>

                {isBuyer && sub.status === "pending_review" && (
                  <>
                    <div className="flex-1">
                      <Label className="text-xs">Review notes</Label>
                      <Textarea
                        value={reviewNotes[sub.id] || ""}
                        onChange={(e) =>
                          setReviewNotes((prev) => ({ ...prev, [sub.id]: e.target.value }))
                        }
                        placeholder="Optional review notes..."
                        rows={2}
                        className="mt-1"
                      />
                    </div>
                    <div className="flex flex-col gap-1">
                      <Button
                        size="sm"
                        className="bg-green-600 hover:bg-green-700"
                        onClick={() =>
                          onReview?.(sub.id, "accepted", reviewNotes[sub.id])
                        }
                      >
                        <Check className="h-4 w-4 mr-1" /> Accept
                      </Button>
                      <Button
                        size="sm"
                        variant="destructive"
                        onClick={() =>
                          onReview?.(sub.id, "rejected", reviewNotes[sub.id])
                        }
                      >
                        <X className="h-4 w-4 mr-1" /> Reject
                      </Button>
                    </div>
                  </>
                )}
              </div>
            </div>
          </CardContent>
        </Card>
      ))}
    </AnimatedList>
  );
}

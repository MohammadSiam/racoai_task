"use client";

import { Badge } from "@repo/ui/badge";

const statusColors: Record<string, string> = {
  open: "bg-blue-500 text-white",
  assigned: "bg-purple-500 text-white",
  in_progress: "bg-yellow-500 text-white",
  completed: "bg-green-500 text-white",
  cancelled: "bg-gray-500 text-white",
  todo: "bg-slate-400 text-white",
  submitted: "bg-orange-500 text-white",
  accepted: "bg-green-500 text-white",
  rejected: "bg-red-500 text-white",
  pending: "bg-yellow-500 text-white",
  pending_review: "bg-orange-500 text-white",
};

function formatStatus(status: string) {
  return status
    .replace(/_/g, " ")
    .replace(/\b\w/g, (c) => c.toUpperCase());
}

export function StatusBadge({ status }: { status: string }) {
  return (
    <Badge className={statusColors[status] || "bg-gray-500 text-white"}>
      {formatStatus(status)}
    </Badge>
  );
}

"use client";

import Link from "next/link";
import { Card, CardContent } from "@repo/ui/card";
import { StatusBadge } from "@/components/shared/status-badge";
import { Calendar } from "lucide-react";
import { format } from "date-fns";

interface TaskCardProps {
  task: {
    id: string;
    title: string;
    description?: string | null;
    status: string;
    dueDate?: string | null;
    order: number;
  };
  href: string;
}

export function TaskCard({ task, href }: TaskCardProps) {
  return (
    <Link href={href}>
      <Card className="hover:shadow-md transition-shadow cursor-pointer">
        <CardContent className="pt-4">
          <div className="flex items-start justify-between gap-2">
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2 mb-1">
                <span className="text-xs text-muted-foreground">#{task.order}</span>
                <h4 className="font-medium text-sm truncate">{task.title}</h4>
              </div>
              {task.description && (
                <p className="text-xs text-muted-foreground line-clamp-1">{task.description}</p>
              )}
              {task.dueDate && (
                <span className="flex items-center gap-1 text-xs text-muted-foreground mt-1">
                  <Calendar className="h-3 w-3" />
                  {format(new Date(task.dueDate), "MMM d, yyyy")}
                </span>
              )}
            </div>
            <StatusBadge status={task.status} />
          </div>
        </CardContent>
      </Card>
    </Link>
  );
}

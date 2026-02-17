"use client";

import Link from "next/link";
import { Card, CardContent, CardHeader, CardTitle } from "@repo/ui/card";
import { StatusBadge } from "@/components/shared/status-badge";
import { Calendar, DollarSign } from "lucide-react";
import { format } from "date-fns";

interface ProjectCardProps {
  project: {
    id: string;
    title: string;
    description: string;
    budget: number;
    status: string;
    deadline?: string | null;
    buyer?: { firstName: string; lastName: string };
  };
  href?: string;
  onClick?: () => void;
}

export function ProjectCard({ project, href, onClick }: ProjectCardProps) {
  const card = (
    <Card className="hover:shadow-md transition-shadow cursor-pointer h-full">
        <CardHeader className="pb-3">
          <div className="flex items-start justify-between gap-2">
            <CardTitle className="text-base line-clamp-1">{project.title}</CardTitle>
            <StatusBadge status={project.status} />
          </div>
        </CardHeader>
        <CardContent>
          <p className="text-sm text-muted-foreground line-clamp-2 mb-4">
            {project.description}
          </p>
          <div className="flex items-center gap-4 text-sm text-muted-foreground">
            <span className="flex items-center gap-1">
              <DollarSign className="h-3.5 w-3.5" />
              {Number(project.budget).toLocaleString()}
            </span>
            {project.deadline && (
              <span className="flex items-center gap-1">
                <Calendar className="h-3.5 w-3.5" />
                {format(new Date(project.deadline), "MMM d, yyyy")}
              </span>
            )}
          </div>
          {project.buyer && (
            <p className="text-xs text-muted-foreground mt-2">
              By {project.buyer.firstName} {project.buyer.lastName}
            </p>
          )}
        </CardContent>
      </Card>
  );

  if (onClick) {
    return <div role="button" tabIndex={0} onClick={onClick} onKeyDown={(e) => { if (e.key === "Enter") onClick(); }}>{card}</div>;
  }

  if (href) {
    return <Link href={href}>{card}</Link>;
  }

  return card;
}

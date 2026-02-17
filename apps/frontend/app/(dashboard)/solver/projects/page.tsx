"use client";

import { PageContainer } from "@/components/layout/page-container";
import { useProjects } from "@/lib/hooks/use-projects";
import { useAuth } from "@/lib/auth-context";
import { ProjectCard } from "@/components/projects/project-card";
import { PageSkeleton } from "@/components/shared/loading-skeleton";
import { EmptyState } from "@/components/shared/empty-state";
import { AnimatedList } from "@repo/ui/animations";
import { Briefcase } from "lucide-react";

export default function SolverProjectsPage() {
  const { user } = useAuth();
  const { data, isLoading } = useProjects({ solverId: user?.id || "" });

  if (isLoading) return <PageSkeleton />;

  const projects = data?.data || [];

  return (
    <PageContainer title="My Work" description="Projects assigned to you">
      {projects.length === 0 ? (
        <EmptyState
          title="No assigned projects"
          description="Browse open projects and submit requests to get started."
          icon={Briefcase}
        />
      ) : (
        <AnimatedList>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {projects.map((project: any) => (
              <ProjectCard
                key={project.id}
                project={project}
                href={`/solver/projects/${project.id}/tasks`}
              />
            ))}
          </div>
        </AnimatedList>
      )}
    </PageContainer>
  );
}

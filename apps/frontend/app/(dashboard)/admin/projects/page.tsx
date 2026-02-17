"use client";

import { PageContainer } from "@/components/layout/page-container";
import { useProjects } from "@/lib/hooks/use-projects";
import { ProjectCard } from "@/components/projects/project-card";
import { PageSkeleton } from "@/components/shared/loading-skeleton";
import { EmptyState } from "@/components/shared/empty-state";
import { AnimatedList } from "@repo/ui/animations";
import { FolderOpen } from "lucide-react";

export default function AdminProjectsPage() {
  const { data, isLoading } = useProjects();

  if (isLoading) return <PageSkeleton />;

  const projects = data?.data || [];

  return (
    <PageContainer title="All Projects" description="Overview of all marketplace projects">
      {projects.length === 0 ? (
        <EmptyState title="No projects yet" description="No projects have been created." icon={FolderOpen} />
      ) : (
        <AnimatedList>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {projects.map((project: any) => (
              <ProjectCard key={project.id} project={project} href={`/buyer/projects/${project.id}`} />
            ))}
          </div>
        </AnimatedList>
      )}
    </PageContainer>
  );
}

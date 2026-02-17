"use client";

import Link from "next/link";
import { PageContainer } from "@/components/layout/page-container";
import { useProjects } from "@/lib/hooks/use-projects";
import { useAuth } from "@/lib/auth-context";
import { ProjectCard } from "@/components/projects/project-card";
import { PageSkeleton } from "@/components/shared/loading-skeleton";
import { EmptyState } from "@/components/shared/empty-state";
import { Button } from "@repo/ui/button";
import { AnimatedList } from "@repo/ui/animations";
import { Plus, FolderOpen } from "lucide-react";

export default function BuyerProjectsPage() {
  const { user } = useAuth();
  const { data, isLoading } = useProjects({ buyerId: user?.id || "" });

  if (isLoading) return <PageSkeleton />;

  const projects = data?.data || [];

  return (
    <PageContainer
      title="My Projects"
      description="Projects you have created"
      action={
        <Link href="/buyer/projects/new">
          <Button className="flex items-center justify-center">
            <Plus className="h-4 w-4 mr-2" /> New Project
          </Button>
        </Link>
      }
    >
      {projects.length === 0 ? (
        <EmptyState
          title="No projects yet"
          description="Create your first project to get started."
          icon={FolderOpen}
        />
      ) : (
        <AnimatedList>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {projects.map((project: any) => (
              <ProjectCard
                key={project.id}
                project={project}
                href={`/buyer/projects/${project.id}`}
              />
            ))}
          </div>
        </AnimatedList>
      )}
    </PageContainer>
  );
}

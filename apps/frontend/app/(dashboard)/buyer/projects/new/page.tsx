"use client";

import { useRouter } from "next/navigation";
import { PageContainer } from "@/components/layout/page-container";
import { ProjectForm } from "@/components/projects/project-form";
import { useCreateProject } from "@/lib/hooks/use-projects";

export default function NewProjectPage() {
  const router = useRouter();
  const createProject = useCreateProject();

  return (
    <PageContainer title="Create Project" description="Define your project for problem solvers">
      <div className="max-w-2xl">
        <ProjectForm
          onSubmit={(data) => {
            createProject.mutate(data as Record<string, unknown>, {
              onSuccess: () => router.push("/buyer/projects"),
            });
          }}
          isLoading={createProject.isPending}
        />
      </div>
    </PageContainer>
  );
}

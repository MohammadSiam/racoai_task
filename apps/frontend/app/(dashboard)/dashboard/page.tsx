"use client";

import { useAuth } from "@/lib/auth-context";
import { UserRole } from "@repo/shared";
import { PageContainer } from "@/components/layout/page-container";
import { Card, CardContent, CardHeader, CardTitle } from "@repo/ui/card";
import { useProjects } from "@/lib/hooks/use-projects";
import { AnimatedList, AnimatedCounter } from "@repo/ui/animations";
import { Briefcase, FolderOpen, Users, CheckCircle } from "lucide-react";
import { PageSkeleton } from "@/components/shared/loading-skeleton";

export default function DashboardPage() {
  const { user } = useAuth();
  const { data, isLoading } = useProjects();

  if (isLoading) return <PageSkeleton />;

  const projects = data?.data || [];
  const total = data?.pagination?.total || 0;

  const stats =
    user?.role === UserRole.ADMIN
      ? [
          { label: "Total Projects", value: total, icon: FolderOpen },
          { label: "Open", value: projects.filter((p: any) => p.status === "open").length, icon: Briefcase },
          { label: "Completed", value: projects.filter((p: any) => p.status === "completed").length, icon: CheckCircle },
        ]
      : user?.role === UserRole.BUYER
        ? [
            { label: "My Projects", value: total, icon: FolderOpen },
            { label: "Active", value: projects.filter((p: any) => p.status === "in_progress").length, icon: Briefcase },
            { label: "Completed", value: projects.filter((p: any) => p.status === "completed").length, icon: CheckCircle },
          ]
        : [
            { label: "Browse Projects", value: total, icon: FolderOpen },
            { label: "Assigned", value: projects.filter((p: any) => p.assignedSolverId === user?.id).length, icon: Briefcase },
          ];

  return (
    <PageContainer
      title={`Welcome, ${user?.firstName}!`}
      description={`Role: ${user?.role?.replace("_", " ")}`}
    >
      <AnimatedList>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {stats.map((stat) => (
            <Card key={stat.label}>
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-sm font-medium text-muted-foreground">
                  {stat.label}
                </CardTitle>
                <stat.icon className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">
                  <AnimatedCounter value={stat.value} />
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </AnimatedList>
    </PageContainer>
  );
}

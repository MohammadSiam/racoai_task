"use client";

import { useState } from "react";
import { PageContainer } from "@/components/layout/page-container";
import { useProjects } from "@/lib/hooks/use-projects";
import { useCreateRequest } from "@/lib/hooks/use-requests";
import { ProjectCard } from "@/components/projects/project-card";
import { PageSkeleton } from "@/components/shared/loading-skeleton";
import { EmptyState } from "@/components/shared/empty-state";
import { AnimatedList } from "@repo/ui/animations";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@repo/ui/dialog";
import { Button } from "@repo/ui/button";
import { Textarea } from "@repo/ui/textarea";
import { Label } from "@repo/ui/label";
import { Search } from "lucide-react";

export default function SolverBrowsePage() {
  const { data, isLoading } = useProjects({ status: "open" });
  const createRequest = useCreateRequest();
  const [requestProject, setRequestProject] = useState<string | null>(null);
  const [message, setMessage] = useState("");

  if (isLoading) return <PageSkeleton />;

  const projects = data?.data || [];

  return (
    <PageContainer title="Browse Projects" description="Find projects to work on">
      {projects.length === 0 ? (
        <EmptyState title="No open projects" description="Check back later for new projects." icon={Search} />
      ) : (
        <AnimatedList>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {projects.map((project: any) => (
              <div key={project.id} onClick={() => setRequestProject(project.id)} className="cursor-pointer">
                <ProjectCard project={project} href="#" />
              </div>
            ))}
          </div>
        </AnimatedList>
      )}

      <Dialog open={!!requestProject} onOpenChange={() => setRequestProject(null)}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Request to Work on Project</DialogTitle>
            <DialogDescription>
              Send a message to the buyer explaining why you are a good fit.
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-2">
            <Label>Message</Label>
            <Textarea
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="I'd like to work on this project because..."
              rows={4}
            />
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setRequestProject(null)}>
              Cancel
            </Button>
            <Button
              disabled={!message.trim() || createRequest.isPending}
              onClick={() => {
                if (requestProject) {
                  createRequest.mutate(
                    { projectId: requestProject, message },
                    { onSuccess: () => { setRequestProject(null); setMessage(""); } },
                  );
                }
              }}
            >
              {createRequest.isPending ? "Sending..." : "Send Request"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </PageContainer>
  );
}

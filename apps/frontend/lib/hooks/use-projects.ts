import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import apiClient from "../api-client";
import { toast } from "@repo/ui/use-toast";

export function useProjects(params?: Record<string, string>) {
  const searchParams = new URLSearchParams(params);
  return useQuery({
    queryKey: ["projects", params],
    queryFn: async () => {
      const { data } = await apiClient.get(`/projects?${searchParams.toString()}`);
      return data;
    },
  });
}

export function useProject(id: string) {
  return useQuery({
    queryKey: ["projects", id],
    queryFn: async () => {
      const { data } = await apiClient.get(`/projects/${id}`);
      return data.data;
    },
    enabled: !!id,
  });
}

export function useCreateProject() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (input: Record<string, unknown>) => {
      const { data } = await apiClient.post("/projects", input);
      return data.data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["projects"] });
      toast({ title: "Project created", variant: "success" });
    },
    onError: (err: any) => {
      toast({ title: "Failed to create project", description: err.response?.data?.error, variant: "destructive" });
    },
  });
}

export function useUpdateProject() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async ({ id, ...input }: { id: string } & Record<string, unknown>) => {
      const { data } = await apiClient.put(`/projects/${id}`, input);
      return data.data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["projects"] });
      toast({ title: "Project updated", variant: "success" });
    },
    onError: (err: any) => {
      toast({ title: "Failed to update project", description: err.response?.data?.error, variant: "destructive" });
    },
  });
}

export function useAssignProject() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async ({ id, solverId }: { id: string; solverId: string }) => {
      const { data } = await apiClient.patch(`/projects/${id}/assign`, { solverId });
      return data.data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["projects"] });
      toast({ title: "Solver assigned", variant: "success" });
    },
    onError: (err: any) => {
      toast({ title: "Failed to assign", description: err.response?.data?.error, variant: "destructive" });
    },
  });
}

export function useUpdateProjectStatus() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async ({ id, status }: { id: string; status: string }) => {
      const { data } = await apiClient.patch(`/projects/${id}/status`, { status });
      return data.data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["projects"] });
      toast({ title: "Status updated", variant: "success" });
    },
    onError: (err: any) => {
      toast({ title: "Failed to update status", description: err.response?.data?.error, variant: "destructive" });
    },
  });
}

import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import apiClient from "../api-client";
import { toast } from "@repo/ui/use-toast";

export function useProjectTasks(projectId: string) {
  return useQuery({
    queryKey: ["tasks", projectId],
    queryFn: async () => {
      const { data } = await apiClient.get(`/projects/${projectId}/tasks`);
      return data.data;
    },
    enabled: !!projectId,
  });
}

export function useTask(projectId: string, taskId: string) {
  return useQuery({
    queryKey: ["tasks", projectId, taskId],
    queryFn: async () => {
      const { data } = await apiClient.get(`/projects/${projectId}/tasks/${taskId}`);
      return data.data;
    },
    enabled: !!projectId && !!taskId,
  });
}

export function useCreateTask() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async ({ projectId, ...input }: { projectId: string } & Record<string, unknown>) => {
      const { data } = await apiClient.post(`/projects/${projectId}/tasks`, input);
      return data.data;
    },
    onSuccess: (_, vars) => {
      queryClient.invalidateQueries({ queryKey: ["tasks", vars.projectId] });
      toast({ title: "Task created", variant: "success" });
    },
    onError: (err: any) => {
      toast({ title: "Failed to create task", description: err.response?.data?.error, variant: "destructive" });
    },
  });
}

export function useUpdateTask() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async ({
      projectId,
      taskId,
      ...input
    }: { projectId: string; taskId: string } & Record<string, unknown>) => {
      const { data } = await apiClient.put(`/projects/${projectId}/tasks/${taskId}`, input);
      return data.data;
    },
    onSuccess: (_, vars) => {
      queryClient.invalidateQueries({ queryKey: ["tasks", vars.projectId] });
      toast({ title: "Task updated", variant: "success" });
    },
    onError: (err: any) => {
      toast({ title: "Failed to update task", description: err.response?.data?.error, variant: "destructive" });
    },
  });
}

export function useUpdateTaskStatus() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async ({
      projectId,
      taskId,
      status,
    }: { projectId: string; taskId: string; status: string }) => {
      const { data } = await apiClient.patch(`/projects/${projectId}/tasks/${taskId}/status`, { status });
      return data.data;
    },
    onSuccess: (_, vars) => {
      queryClient.invalidateQueries({ queryKey: ["tasks", vars.projectId] });
      toast({ title: "Task status updated", variant: "success" });
    },
    onError: (err: any) => {
      toast({ title: "Failed to update status", description: err.response?.data?.error, variant: "destructive" });
    },
  });
}

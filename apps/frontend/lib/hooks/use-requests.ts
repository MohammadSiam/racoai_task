import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import apiClient from "../api-client";
import { toast } from "@repo/ui/use-toast";

export function useProjectRequests(projectId: string) {
  return useQuery({
    queryKey: ["requests", projectId],
    queryFn: async () => {
      const { data } = await apiClient.get(`/projects/${projectId}/requests`);
      return data.data;
    },
    enabled: !!projectId,
  });
}

export function useCreateRequest() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async ({ projectId, message }: { projectId: string; message: string }) => {
      const { data } = await apiClient.post(`/projects/${projectId}/requests`, { message });
      return data.data;
    },
    onSuccess: (_, vars) => {
      queryClient.invalidateQueries({ queryKey: ["requests", vars.projectId] });
      toast({ title: "Request submitted", variant: "success" });
    },
    onError: (err: any) => {
      toast({ title: "Failed to submit request", description: err.response?.data?.error, variant: "destructive" });
    },
  });
}

export function useAcceptRequest() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async ({ projectId, requestId }: { projectId: string; requestId: string }) => {
      const { data } = await apiClient.patch(`/projects/${projectId}/requests/${requestId}/accept`);
      return data.data;
    },
    onSuccess: (_, vars) => {
      queryClient.invalidateQueries({ queryKey: ["requests", vars.projectId] });
      toast({ title: "Request accepted", variant: "success" });
    },
    onError: (err: any) => {
      toast({ title: "Failed to accept request", description: err.response?.data?.error, variant: "destructive" });
    },
  });
}

export function useRejectRequest() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async ({ projectId, requestId }: { projectId: string; requestId: string }) => {
      const { data } = await apiClient.patch(`/projects/${projectId}/requests/${requestId}/reject`);
      return data.data;
    },
    onSuccess: (_, vars) => {
      queryClient.invalidateQueries({ queryKey: ["requests", vars.projectId] });
      toast({ title: "Request rejected", variant: "success" });
    },
    onError: (err: any) => {
      toast({ title: "Failed to reject request", description: err.response?.data?.error, variant: "destructive" });
    },
  });
}

export function useWithdrawRequest() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async ({ projectId, requestId }: { projectId: string; requestId: string }) => {
      await apiClient.delete(`/projects/${projectId}/requests/${requestId}`);
    },
    onSuccess: (_, vars) => {
      queryClient.invalidateQueries({ queryKey: ["requests", vars.projectId] });
      toast({ title: "Request withdrawn", variant: "success" });
    },
    onError: (err: any) => {
      toast({ title: "Failed to withdraw", description: err.response?.data?.error, variant: "destructive" });
    },
  });
}

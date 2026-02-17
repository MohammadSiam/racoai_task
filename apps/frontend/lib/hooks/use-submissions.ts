import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import apiClient from "../api-client";
import { toast } from "@repo/ui/use-toast";

export function useTaskSubmissions(taskId: string) {
  return useQuery({
    queryKey: ["submissions", taskId],
    queryFn: async () => {
      const { data } = await apiClient.get(`/tasks/${taskId}/submissions`);
      return data.data;
    },
    enabled: !!taskId,
  });
}

export function useCreateSubmission() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async ({ taskId, file, notes }: { taskId: string; file: File; notes?: string }) => {
      const formData = new FormData();
      formData.append("file", file);
      if (notes) formData.append("notes", notes);
      const { data } = await apiClient.post(`/tasks/${taskId}/submissions`, formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });
      return data.data;
    },
    onSuccess: (_, vars) => {
      queryClient.invalidateQueries({ queryKey: ["submissions", vars.taskId] });
      queryClient.invalidateQueries({ queryKey: ["tasks"] });
      toast({ title: "Submission uploaded", variant: "success" });
    },
    onError: (err: any) => {
      toast({ title: "Upload failed", description: err.response?.data?.error, variant: "destructive" });
    },
  });
}

export function useReviewSubmission() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async ({
      taskId,
      submissionId,
      status,
      reviewNotes,
    }: { taskId: string; submissionId: string; status: string; reviewNotes?: string }) => {
      const { data } = await apiClient.patch(`/tasks/${taskId}/submissions/${submissionId}/review`, {
        status,
        reviewNotes,
      });
      return data.data;
    },
    onSuccess: (_, vars) => {
      queryClient.invalidateQueries({ queryKey: ["submissions", vars.taskId] });
      queryClient.invalidateQueries({ queryKey: ["tasks"] });
      toast({ title: "Review submitted", variant: "success" });
    },
    onError: (err: any) => {
      toast({ title: "Review failed", description: err.response?.data?.error, variant: "destructive" });
    },
  });
}

export function getDownloadUrl(taskId: string, submissionId: string) {
  return `${process.env.NEXT_PUBLIC_API_URL || "http://localhost:4000/api"}/tasks/${taskId}/submissions/${submissionId}/download`;
}

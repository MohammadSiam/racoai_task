import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import apiClient from "../api-client";
import { toast } from "@repo/ui/use-toast";

export function useUsers(page = 1, limit = 10) {
  return useQuery({
    queryKey: ["users", page, limit],
    queryFn: async () => {
      const { data } = await apiClient.get(`/users?page=${page}&limit=${limit}`);
      return data;
    },
  });
}

export function useUser(id: string) {
  return useQuery({
    queryKey: ["users", id],
    queryFn: async () => {
      const { data } = await apiClient.get(`/users/${id}`);
      return data.data;
    },
    enabled: !!id,
  });
}

export function useUpdateUserRole() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async ({ id, role }: { id: string; role: string }) => {
      const { data } = await apiClient.patch(`/users/${id}/role`, { role });
      return data.data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["users"] });
      toast({ title: "Role updated successfully", variant: "success" });
    },
    onError: (err: any) => {
      toast({ title: "Failed to update role", description: err.response?.data?.error, variant: "destructive" });
    },
  });
}

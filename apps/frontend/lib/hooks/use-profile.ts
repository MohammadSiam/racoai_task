import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import apiClient from "../api-client";
import { toast } from "@repo/ui/use-toast";

export function useMyProfile() {
  return useQuery({
    queryKey: ["profile", "me"],
    queryFn: async () => {
      const { data } = await apiClient.get("/profile");
      return data.data;
    },
    retry: false,
  });
}

export function useProfileByUser(userId: string) {
  return useQuery({
    queryKey: ["profile", userId],
    queryFn: async () => {
      const { data } = await apiClient.get(`/profile/${userId}`);
      return data.data;
    },
    enabled: !!userId,
  });
}

export function useSaveProfile() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (input: Record<string, unknown>) => {
      const { data } = await apiClient.post("/profile", input);
      return data.data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["profile"] });
      toast({ title: "Profile saved", variant: "success" });
    },
    onError: (err: any) => {
      toast({ title: "Failed to save profile", description: err.response?.data?.error, variant: "destructive" });
    },
  });
}

"use client";

import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { profileSchema, type ProfileInput } from "@repo/shared";
import { PageContainer } from "@/components/layout/page-container";
import { useMyProfile, useSaveProfile } from "@/lib/hooks/use-profile";
import { Button } from "@repo/ui/button";
import { Input } from "@repo/ui/input";
import { Label } from "@repo/ui/label";
import { Textarea } from "@repo/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle } from "@repo/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@repo/ui/select";
import { PageSkeleton } from "@/components/shared/loading-skeleton";

export default function SolverProfilePage() {
  const { data: profile, isLoading } = useMyProfile();
  const saveProfile = useSaveProfile();

  const {
    register,
    handleSubmit,
    setValue,
    reset,
    formState: { errors },
  } = useForm<ProfileInput>({ resolver: zodResolver(profileSchema) });

  useEffect(() => {
    if (profile) {
      reset({
        bio: profile.bio || "",
        skills: profile.skills || [],
        experienceLevel: profile.experienceLevel || undefined,
        portfolioUrl: profile.portfolioUrl || "",
      });
    }
  }, [profile, reset]);

  if (isLoading) return <PageSkeleton />;

  const onSubmit = (data: ProfileInput) => {
    saveProfile.mutate(data as Record<string, unknown>);
  };

  return (
    <PageContainer title="My Profile" description="Manage your solver profile">
      <Card className="max-w-2xl">
        <CardHeader>
          <CardTitle>Profile Information</CardTitle>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="bio">Bio</Label>
              <Textarea id="bio" {...register("bio")} placeholder="Tell buyers about yourself..." rows={4} />
            </div>
            <div className="space-y-2">
              <Label htmlFor="skills">Skills (comma separated)</Label>
              <Input
                id="skills"
                defaultValue={profile?.skills?.join(", ") || ""}
                onChange={(e) =>
                  setValue(
                    "skills",
                    e.target.value.split(",").map((s: string) => s.trim()).filter(Boolean),
                  )
                }
                placeholder="React, Node.js, TypeScript"
              />
            </div>
            <div className="space-y-2">
              <Label>Experience Level</Label>
              <Select
                defaultValue={profile?.experienceLevel || undefined}
                onValueChange={(v) => setValue("experienceLevel", v as ProfileInput["experienceLevel"])}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select level" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="junior">Junior</SelectItem>
                  <SelectItem value="mid">Mid</SelectItem>
                  <SelectItem value="senior">Senior</SelectItem>
                  <SelectItem value="expert">Expert</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="portfolioUrl">Portfolio URL</Label>
              <Input id="portfolioUrl" {...register("portfolioUrl")} placeholder="https://..." />
              {errors.portfolioUrl && (
                <p className="text-sm text-destructive">{errors.portfolioUrl.message}</p>
              )}
            </div>
            <Button type="submit" disabled={saveProfile.isPending}>
              {saveProfile.isPending ? "Saving..." : "Save Profile"}
            </Button>
          </form>
        </CardContent>
      </Card>
    </PageContainer>
  );
}

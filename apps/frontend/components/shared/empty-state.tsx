"use client";

import { InboxIcon } from "lucide-react";
import { FadeIn } from "@repo/ui/animations";

export function EmptyState({
  title = "No items found",
  description = "There's nothing here yet.",
  icon: Icon = InboxIcon,
}: {
  title?: string;
  description?: string;
  icon?: React.ComponentType<{ className?: string }>;
}) {
  return (
    <FadeIn className="flex flex-col items-center justify-center py-16 text-center">
      <Icon className="h-12 w-12 text-muted-foreground mb-4" />
      <h3 className="text-lg font-semibold">{title}</h3>
      <p className="text-sm text-muted-foreground mt-1">{description}</p>
    </FadeIn>
  );
}

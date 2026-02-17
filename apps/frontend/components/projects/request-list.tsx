"use client";

import { Button } from "@repo/ui/button";
import { Card, CardContent } from "@repo/ui/card";
import { StatusBadge } from "@/components/shared/status-badge";
import { AnimatedList } from "@repo/ui/animations";
import { Check, X } from "lucide-react";

interface Request {
  id: string;
  message: string;
  status: string;
  createdAt: string;
  solver: { id: string; firstName: string; lastName: string; email: string };
}

interface RequestListProps {
  requests: Request[];
  isBuyer?: boolean;
  onAccept?: (requestId: string, solverId: string) => void;
  onReject?: (requestId: string) => void;
}

export function RequestList({ requests, isBuyer, onAccept, onReject }: RequestListProps) {
  return (
    <AnimatedList>
      {requests.map((req) => (
        <Card key={req.id} className="mb-3">
          <CardContent className="pt-4">
            <div className="flex items-start justify-between">
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-1">
                  <span className="font-medium text-sm">
                    {req.solver.firstName} {req.solver.lastName}
                  </span>
                  <StatusBadge status={req.status} />
                </div>
                <p className="text-sm text-muted-foreground">{req.message}</p>
              </div>
              {isBuyer && req.status === "pending" && (
                <div className="flex gap-2 ml-4">
                  <Button
                    size="sm"
                    variant="outline"
                    className="text-green-600"
                    onClick={() => onAccept?.(req.id, req.solver.id)}
                  >
                    <Check className="h-4 w-4" />
                  </Button>
                  <Button
                    size="sm"
                    variant="outline"
                    className="text-red-600"
                    onClick={() => onReject?.(req.id)}
                  >
                    <X className="h-4 w-4" />
                  </Button>
                </div>
              )}
            </div>
          </CardContent>
        </Card>
      ))}
    </AnimatedList>
  );
}

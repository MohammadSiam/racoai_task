export enum UserRole {
  ADMIN = "admin",
  BUYER = "buyer",
  PROBLEM_SOLVER = "problem_solver",
}

export enum ProjectStatus {
  OPEN = "open",
  ASSIGNED = "assigned",
  IN_PROGRESS = "in_progress",
  COMPLETED = "completed",
  CANCELLED = "cancelled",
}

export enum TaskStatus {
  TODO = "todo",
  IN_PROGRESS = "in_progress",
  SUBMITTED = "submitted",
  ACCEPTED = "accepted",
  REJECTED = "rejected",
}

export enum SubmissionStatus {
  PENDING_REVIEW = "pending_review",
  ACCEPTED = "accepted",
  REJECTED = "rejected",
}

export enum RequestStatus {
  PENDING = "pending",
  ACCEPTED = "accepted",
  REJECTED = "rejected",
}

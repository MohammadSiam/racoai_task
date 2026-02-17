import { z } from "zod";
import { UserRole, ProjectStatus, TaskStatus, SubmissionStatus } from "./enums";

// Helper: treat empty strings as undefined for optional form fields
const optionalStr = z.preprocess(
  (val) => (val === "" || val === undefined ? undefined : val),
  z.string().min(1).optional(),
);
const optionalNum = z.preprocess(
  (val) => (val === "" || val === undefined || (typeof val === "number" && isNaN(val)) ? undefined : Number(val)),
  z.number().int().nonnegative().optional(),
);

// Auth
export const registerSchema = z.object({
  email: z.string().email(),
  password: z.string().min(6),
  firstName: z.string().min(1).max(50),
  lastName: z.string().min(1).max(50),
  role: z.enum([UserRole.BUYER, UserRole.PROBLEM_SOLVER]),
});

export const loginSchema = z.object({
  email: z.string().email(),
  password: z.string().min(1),
});

// Profile
export const profileSchema = z.object({
  bio: z.string().max(1000).optional(),
  skills: z.array(z.string()).optional(),
  experienceLevel: z.enum(["junior", "mid", "senior", "expert"]).optional(),
  portfolioUrl: z.string().url().optional().or(z.literal("")),
});

// Project
export const createProjectSchema = z.object({
  title: z.string().min(1).max(200),
  description: z.string().min(1).max(5000),
  budget: z.number().positive(),
  deadline: optionalStr,
});

export const updateProjectSchema = z.object({
  title: z.string().min(1).max(200).optional(),
  description: z.string().min(1).max(5000).optional(),
  budget: z.number().positive().optional(),
  deadline: optionalStr.nullable(),
});

export const updateProjectStatusSchema = z.object({
  status: z.enum([
    ProjectStatus.OPEN,
    ProjectStatus.ASSIGNED,
    ProjectStatus.IN_PROGRESS,
    ProjectStatus.COMPLETED,
    ProjectStatus.CANCELLED,
  ]),
});

export const assignProjectSchema = z.object({
  solverId: z.string().uuid(),
});

// Project Request
export const createRequestSchema = z.object({
  message: z.string().min(1).max(2000),
});

// Task
export const createTaskSchema = z.object({
  title: z.string().min(1).max(200),
  description: z.preprocess(
    (val) => (val === "" || val === undefined ? undefined : val),
    z.string().max(5000).optional(),
  ),
  dueDate: optionalStr,
  order: optionalNum,
});

export const updateTaskSchema = z.object({
  title: z.string().min(1).max(200).optional(),
  description: z.preprocess(
    (val) => (val === "" || val === undefined ? undefined : val),
    z.string().max(5000).optional(),
  ),
  dueDate: optionalStr.nullable(),
  order: optionalNum,
});

export const updateTaskStatusSchema = z.object({
  status: z.enum([
    TaskStatus.TODO,
    TaskStatus.IN_PROGRESS,
    TaskStatus.SUBMITTED,
    TaskStatus.ACCEPTED,
    TaskStatus.REJECTED,
  ]),
});

// Submission
export const createSubmissionSchema = z.object({
  notes: z.string().max(2000).optional(),
});

export const reviewSubmissionSchema = z.object({
  status: z.enum([SubmissionStatus.ACCEPTED, SubmissionStatus.REJECTED]),
  reviewNotes: z.string().max(2000).optional(),
});

// User management (admin)
export const updateUserRoleSchema = z.object({
  role: z.enum([UserRole.ADMIN, UserRole.BUYER, UserRole.PROBLEM_SOLVER]),
});

// Type exports from schemas
export type RegisterInput = z.infer<typeof registerSchema>;
export type LoginInput = z.infer<typeof loginSchema>;
export type ProfileInput = z.infer<typeof profileSchema>;
export type CreateProjectInput = z.infer<typeof createProjectSchema>;
export type UpdateProjectInput = z.infer<typeof updateProjectSchema>;
export type CreateRequestInput = z.infer<typeof createRequestSchema>;
export type CreateTaskInput = z.infer<typeof createTaskSchema>;
export type UpdateTaskInput = z.infer<typeof updateTaskSchema>;
export type CreateSubmissionInput = z.infer<typeof createSubmissionSchema>;
export type ReviewSubmissionInput = z.infer<typeof reviewSubmissionSchema>;
export type UpdateUserRoleInput = z.infer<typeof updateUserRoleSchema>;

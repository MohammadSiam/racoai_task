import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
  JoinColumn,
  CreateDateColumn,
  UpdateDateColumn,
} from "typeorm";
import { RequestStatus } from "@repo/shared";
import { User } from "./User";
import { Project } from "./Project";

@Entity("project_requests")
export class ProjectRequest {
  @PrimaryGeneratedColumn("uuid")
  id!: string;

  @Column("uuid")
  projectId!: string;

  @Column("uuid")
  solverId!: string;

  @Column("text")
  message!: string;

  @Column({
    type: "enum",
    enum: RequestStatus,
    default: RequestStatus.PENDING,
  })
  status!: RequestStatus;

  @CreateDateColumn()
  createdAt!: Date;

  @UpdateDateColumn()
  updatedAt!: Date;

  @ManyToOne(() => Project, (project) => project.requests, {
    onDelete: "CASCADE",
  })
  @JoinColumn({ name: "projectId" })
  project!: Project;

  @ManyToOne(() => User, (user) => user.projectRequests, {
    onDelete: "CASCADE",
  })
  @JoinColumn({ name: "solverId" })
  solver!: User;
}

import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
  OneToMany,
  JoinColumn,
  CreateDateColumn,
  UpdateDateColumn,
} from "typeorm";
import { TaskStatus } from "@repo/shared";
import { Project } from "./Project";
import { User } from "./User";
import { Submission } from "./Submission";

@Entity("tasks")
export class Task {
  @PrimaryGeneratedColumn("uuid")
  id!: string;

  @Column("uuid")
  projectId!: string;

  @Column("uuid")
  createdById!: string;

  @Column({ type: "varchar" })
  title!: string;

  @Column("text", { nullable: true })
  description!: string | null;

  @Column({ type: "timestamp", nullable: true })
  dueDate!: Date | null;

  @Column({
    type: "enum",
    enum: TaskStatus,
    default: TaskStatus.TODO,
  })
  status!: TaskStatus;

  @Column({ type: "int", default: 0 })
  order!: number;

  @CreateDateColumn()
  createdAt!: Date;

  @UpdateDateColumn()
  updatedAt!: Date;

  @ManyToOne(() => Project, (project) => project.tasks, {
    onDelete: "CASCADE",
  })
  @JoinColumn({ name: "projectId" })
  project!: Project;

  @ManyToOne(() => User, { onDelete: "CASCADE" })
  @JoinColumn({ name: "createdById" })
  createdBy!: User;

  @OneToMany(() => Submission, (submission) => submission.task)
  submissions?: Submission[];
}

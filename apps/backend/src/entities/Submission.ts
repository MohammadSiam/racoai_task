import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
  JoinColumn,
  CreateDateColumn,
  UpdateDateColumn,
} from "typeorm";
import { SubmissionStatus } from "@repo/shared";
import { Task } from "./Task";
import { User } from "./User";

@Entity("submissions")
export class Submission {
  @PrimaryGeneratedColumn("uuid")
  id!: string;

  @Column("uuid")
  taskId!: string;

  @Column("uuid")
  submittedById!: string;

  @Column({ type: "varchar" })
  filePath!: string;

  @Column({ type: "varchar" })
  originalFileName!: string;

  @Column({ type: "bigint" })
  fileSize!: number;

  @Column("text", { nullable: true })
  notes!: string | null;

  @Column({
    type: "enum",
    enum: SubmissionStatus,
    default: SubmissionStatus.PENDING_REVIEW,
  })
  status!: SubmissionStatus;

  @Column("text", { nullable: true })
  reviewNotes!: string | null;

  @CreateDateColumn()
  createdAt!: Date;

  @UpdateDateColumn()
  updatedAt!: Date;

  @ManyToOne(() => Task, (task) => task.submissions, { onDelete: "CASCADE" })
  @JoinColumn({ name: "taskId" })
  task!: Task;

  @ManyToOne(() => User, (user) => user.submissions, { onDelete: "CASCADE" })
  @JoinColumn({ name: "submittedById" })
  submittedBy!: User;
}

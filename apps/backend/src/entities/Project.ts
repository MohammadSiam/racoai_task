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
import { ProjectStatus } from "@repo/shared";
import { User } from "./User";
import { ProjectRequest } from "./ProjectRequest";
import { Task } from "./Task";

@Entity("projects")
export class Project {
  @PrimaryGeneratedColumn("uuid")
  id!: string;

  @Column("uuid")
  buyerId!: string;

  @Column("uuid", { nullable: true })
  assignedSolverId!: string | null;

  @Column({ type: "varchar" })
  title!: string;

  @Column("text")
  description!: string;

  @Column("decimal", { precision: 10, scale: 2 })
  budget!: number;

  @Column({ type: "timestamp", nullable: true })
  deadline!: Date | null;

  @Column({
    type: "enum",
    enum: ProjectStatus,
    default: ProjectStatus.OPEN,
  })
  status!: ProjectStatus;

  @CreateDateColumn()
  createdAt!: Date;

  @UpdateDateColumn()
  updatedAt!: Date;

  @ManyToOne(() => User, (user) => user.buyerProjects, { onDelete: "CASCADE" })
  @JoinColumn({ name: "buyerId" })
  buyer!: User;

  @ManyToOne(() => User, (user) => user.solverProjects, { nullable: true })
  @JoinColumn({ name: "assignedSolverId" })
  assignedSolver!: User | null;

  @OneToMany(() => ProjectRequest, (request) => request.project)
  requests?: ProjectRequest[];

  @OneToMany(() => Task, (task) => task.project)
  tasks?: Task[];
}

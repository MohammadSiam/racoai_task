import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
  OneToMany,
  OneToOne,
} from "typeorm";
import { UserRole } from "@repo/shared";
import { Project } from "./Project";
import { Profile } from "./Profile";
import { ProjectRequest } from "./ProjectRequest";
import { Submission } from "./Submission";

@Entity("users")
export class User {
  @PrimaryGeneratedColumn("uuid")
  id!: string;

  @Column({ type: "varchar", unique: true })
  email!: string;

  @Column({ type: "varchar", select: false })
  password!: string;

  @Column({ type: "varchar" })
  firstName!: string;

  @Column({ type: "varchar" })
  lastName!: string;

  @Column({ type: "enum", enum: UserRole, default: UserRole.BUYER })
  role!: UserRole;

  @CreateDateColumn()
  createdAt!: Date;

  @UpdateDateColumn()
  updatedAt!: Date;

  @OneToOne(() => Profile, (profile) => profile.user)
  profile?: Profile;

  @OneToMany(() => Project, (project) => project.buyer)
  buyerProjects?: Project[];

  @OneToMany(() => Project, (project) => project.assignedSolver)
  solverProjects?: Project[];

  @OneToMany(() => ProjectRequest, (request) => request.solver)
  projectRequests?: ProjectRequest[];

  @OneToMany(() => Submission, (submission) => submission.submittedBy)
  submissions?: Submission[];
}

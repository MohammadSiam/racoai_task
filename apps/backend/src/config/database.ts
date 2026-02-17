import { DataSource } from "typeorm";
import { env } from "./env";
import { User } from "../entities/User";
import { Profile } from "../entities/Profile";
import { Project } from "../entities/Project";
import { ProjectRequest } from "../entities/ProjectRequest";
import { Task } from "../entities/Task";
import { Submission } from "../entities/Submission";

export const AppDataSource = new DataSource({
  type: "postgres",
  host: env.db.host,
  port: env.db.port,
  username: env.db.user,
  password: env.db.password,
  database: env.db.name,
  synchronize: true,
  logging: false,
  entities: [User, Profile, Project, ProjectRequest, Task, Submission],
});

import "reflect-metadata";
import bcrypt from "bcryptjs";
import { AppDataSource } from "../config/database";
import { User } from "../entities/User";
import { UserRole } from "@repo/shared";

async function seed() {
  await AppDataSource.initialize();
  console.log("Database connected for seeding");

  const userRepo = AppDataSource.getRepository(User);

  const existingAdmin = await userRepo.findOneBy({
    email: "admin@marketplace.com",
  });

  if (!existingAdmin) {
    const hashedPassword = await bcrypt.hash("admin123", 12);
    const admin = userRepo.create({
      email: "admin@marketplace.com",
      password: hashedPassword,
      firstName: "Admin",
      lastName: "User",
      role: UserRole.ADMIN,
    });
    await userRepo.save(admin);
    console.log("Admin user created: admin@marketplace.com / admin123");
  } else {
    console.log("Admin user already exists");
  }

  await AppDataSource.destroy();
  console.log("Seeding complete");
}

seed().catch((err) => {
  console.error("Seeding failed:", err);
  process.exit(1);
});

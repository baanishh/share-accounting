import bcrypt from "bcrypt";
import Repository from "../database/repository";
import { UserRole } from "../database/models/user";

export const seedDefaultAdmin = async () => {
  try {
    const adminExists = await Repository.UserRepo.checkAdminExists();
    if (!adminExists) {
      const hashedPassword = await bcrypt.hash("password", 10);
      await Repository.UserRepo.createUser({
        username: "admin",
        password: hashedPassword,
        role: UserRole.ADMIN,
        isActive: 1,
      });
      console.log("Default static admin created: username 'admin', password 'password'");
    }
  } catch (error) {
    console.error("Error seeding default admin:", error);
  }
};

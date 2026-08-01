import express, { Request, Response } from "express";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import Repository from "../../../database/repository";
import { loginSchema } from "../../../validation/auth.validation";
import { validate } from "../../../middleware/validate.middleware";
import { ENV } from "../../../config/env.config";

const router = express.Router();

router.post(
  "/login",
  validate(loginSchema),
  async (req: Request, res: Response): Promise<void> => {
    try {
      const { username, password, role } = req.body;

      const user = await Repository.UserRepo.findByUsername(username);
      if (!user || !user.isActive) {
        res
          .status(401)
          .json({
            success: false,
            message: "Invalid credentials or account disabled",
          });
        return;
      }

      if (role && user.role !== role) {
        res
          .status(401)
          .json({
            success: false,
            message: `This account does not have ${role} access`,
          });
        return;
      }

      const isMatch = await bcrypt.compare(password, user.password!);
      if (!isMatch) {
        res
          .status(401)
          .json({ success: false, message: "Invalid credentials" });
        return;
      }

      const payload = {
        id: user._id,
        username: user.username,
        role: user.role,
      };

      const token = jwt.sign(payload, ENV.JWT_SECRET, { expiresIn: "1d" });

      res.status(200).json({
        success: true,
        message: "Login successful",
        token,
        userRole: user.role,
        username: user.username,
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: "Server error",
        error: (error as Error).message,
      });
    }
  },
);

export default router;

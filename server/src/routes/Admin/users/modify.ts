import express, { Request, Response } from "express";
import bcrypt from "bcrypt";
import Repository from "../../../database/repository";
import {
  authenticate,
  requireAdmin,
} from "../../../middleware/auth.middleware";
import {
  createUserSchema,
  updateUserSchema,
} from "../../../validation/auth.validation";
import { validate } from "../../../middleware/validate.middleware";

const router = express.Router();

router.use(authenticate, requireAdmin);

router.post(
  "/create",
  validate(createUserSchema),
  async (req: Request, res: Response): Promise<void> => {
    try {
      const { username, password, role } = req.body;

      const existingUser = await Repository.UserRepo.findByUsername(username);
      if (existingUser) {
        res
          .status(400)
          .json({ success: false, message: "Username already exists" });
        return;
      }

      const hashedPassword = await bcrypt.hash(password, 10);
      const newUser = await Repository.UserRepo.createUser({
        username,
        password: hashedPassword,
        role,
        isActive: 1,
      });

      res.status(201).json({
        success: true,
        message: `${role} created successfully`,
        _id: newUser._id,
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

router.post(
  "/update",
  validate(updateUserSchema),
  async (req: Request, res: Response): Promise<void> => {
    try {
      const { id, username, password, role, isActive } = req.body;

      const updates: Record<string, any> = {};
      if (username) {
        const existingUser = await Repository.UserRepo.findByUsername(username);
        if (existingUser && existingUser._id.toString() !== id) {
          res.status(400).json({
            success: false,
            message: "Username already taken by another user",
          });
          return;
        }
        updates.username = username;
      }

      if (password && password.trim() !== "")
        updates.password = await bcrypt.hash(password, 10);
      if (role) updates.role = role;
      if (isActive !== undefined) updates.isActive = isActive;

      const user = await Repository.UserRepo.editUser(id, updates);
      if (user) {
        res
          .status(200)
          .json({ success: true, message: "User updated successfully" });
      } else {
        res.status(404).json({ success: false, message: "User not found" });
      }
    } catch (error) {
      res.status(500).json({
        success: false,
        message: "Server error",
        error: (error as Error).message,
      });
    }
  },
);

router.post("/disable", async (req: Request, res: Response): Promise<void> => {
  try {
    const { id } = req.body;
    const user = await Repository.UserRepo.editUser(id, { isActive: 0 });
    if (user) {
      res
        .status(200)
        .json({ success: true, message: "User disabled successfully" });
    } else {
      res.status(404).json({ success: false, message: "User not found" });
    }
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Server error",
      error: (error as Error).message,
    });
  }
});

router.post("/delete", async (req: Request, res: Response): Promise<void> => {
  try {
    const { id } = req.body;
    const user = await Repository.UserRepo.deleteUser(id);
    if (user) {
      res.status(200).json({
        success: true,
        message: "User permanently deleted successfully",
      });
    } else {
      res.status(404).json({ success: false, message: "User not found" });
    }
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Server error",
      error: (error as Error).message,
    });
  }
});

export default router;

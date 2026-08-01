import express, { Request, Response } from "express";
import Repository from "../../../database/repository";
import {
  createTenantSchema,
  editTenantSchema,
} from "../../../validation/tenant.validation";
import { validate } from "../../../middleware/validate.middleware";

const router = express.Router();

router.post(
  "/register",
  validate(createTenantSchema),
  async (req: Request, res: Response) => {
    try {
      const { full_name, phone_number, address, email } = req.body;
      const tenantObj = {
        fullName: full_name.trim(),
        phoneNumber: phone_number.trim(),
        address: address?.trim(),
        email: email?.trim(),
        isDeleted: 0,
      };
      const newTenant = await Repository.TenantRepo.createTenant(tenantObj);
      res.status(200).json({
        success: true,
        message: "Tenant created successfully",
        _id: newTenant._id
      });
    } catch (error) {
      res.status(400).json({
        success: false,
        message: "Server error",
        error: (error as Error).message,
      });
    }
  },
);

router.post(
  "/update",
  validate(editTenantSchema),
  async (req: Request, res: Response) => {
    try {
      const { id, full_name, phone_number, address, email } = req.body;

      const updates: Record<string, string> = {};
      if (full_name) updates.fullName = full_name.trim();
      if (phone_number) updates.phoneNumber = phone_number.trim();
      if (address) updates.address = address.trim();
      if (email) updates.email = email.trim();

      const tenant = await Repository.TenantRepo.editTneant(id, updates);
      if (tenant) {
        res
          .status(200)
          .json({ success: true, message: "Tenant updated Successfully" });
      } else {
        res.status(404).json({ success: false, message: "Tenant not found" });
      }
    } catch (error) {
      res.status(400).json({
        success: false,
        message: "Server error",
        error: (error as Error).message,
      });
    }
  },
);

router.post("/delete", async (req: Request, res: Response) => {
  try {
    const { id } = req.body;
    const tenant = await Repository.TenantRepo.editTneant(id, {
      isDeleted: 1,
    });
    if (tenant) {
      res.status(200).json({
        success: true,
        message: "Tenant deleted successfully",
      });
    } else {
      res.status(404).json({
        success: false,
        message: "Tenant not found",
      });
    }
  } catch (error) {
    res.status(400).json({
      success: false,
      message: "Server error",
      error: (error as Error).message,
    });
  }
});

export default router;

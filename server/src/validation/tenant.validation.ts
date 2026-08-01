import { z } from "zod";
import Repository from '../database/repository'

export const createTenantSchema = z
  .object({
    full_name: z.string().min(3, "Full name must be at least 3 characters"),

    email: z.string().email("Invalid email address"),

    phone_number: z.string().min(8, "Phone number too short"),

    address: z.string().min(1, "Address is required"),
  })
  .superRefine(async (data, ctx) => {
    const [emailExists, phoneExists] = await Promise.all([
      Repository.TenantRepo.checkFieldExists("email", data.email),
      Repository.TenantRepo.checkFieldExists("phoneNumber", data.phone_number),
    ]);

    if (emailExists) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        message: "Email already exists",
        path: ["email"],
      });
    }

    if (phoneExists) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        message: "Phone number already exists",
        path: ["phone_number"],
      });
    }
  });

  export const editTenantSchema = z
  .object({
    full_name: z.string().min(3).optional(),
    email: z.string().email().optional(),
    phone_number: z.string().min(8).optional(),
    address: z.string().optional(),
    id: z.string().optional()
  })
  .superRefine(async (data, ctx) => {
    const tenantId = data.id;
    console.log(tenantId , "tenant");
    

    const checks = await Promise.all([
      data.email
        ? Repository.TenantRepo.checkFieldExists("email", data.email, tenantId)
        : false,
      data.phone_number
        ? Repository.TenantRepo.checkFieldExists("phoneNumber", data.phone_number, tenantId)
        : false,
    ]);

    if (checks[0]) ctx.addIssue({ code: z.ZodIssueCode.custom, message: "Email already exists", path: ["email"] });
    if (checks[1]) ctx.addIssue({ code: z.ZodIssueCode.custom, message: "Phone number already exists", path: ["phone_number"] });
  });

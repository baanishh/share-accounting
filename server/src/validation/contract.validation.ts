import { z } from "zod";
import Repository from "../database/repository";

export const createContractSchema = z
  .object({
    tenant_id: z.string().optional(),

    full_name: z.string().optional(),
    email: z.string().optional(),
    phone_number: z.string().optional(),
    address: z.string().optional(),

    property_id: z.string().min(1, "Property is required"),

    units: z
      .array(
        z.object({
          unit_id: z.string().min(1, "Unit is required"),
        }),
      )
      .min(1, "At least one unit is required"),

    start_date: z.string().min(1, "Start date is required"),
    end_date: z.string().min(1, "End date is required"),

    rent_amount: z.string().min(1, "Rent Amount is required"),
    security_deposit: z.string().min(1, "Security Deposit is required"),

    payment_frequency: z.string().optional(),
    remarks: z.string().optional(),
    admin_fee: z.string().optional(),
    vat_enabled:  z.string().optional(),
    vat_mode: z.enum(["upfront", "installment"]).default("upfront").optional(),
    facilities: z.array(z.string()).optional(),
  })
  .superRefine(async (data, ctx) => {
    if (!data.tenant_id) {
      if (!data.full_name?.trim()) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          message: "Full name is required",
          path: ["full_name"],
        });
      }

      if (!data.address?.trim()) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          message: "Address is required",
          path: ["address"],
        });
      }

      let emailValid = false;

      if (!data.email) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          message: "Email is required",
          path: ["email"],
        });
      } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          message: "Invalid email address",
          path: ["email"],
        });
      } else {
        emailValid = true;
      }

      let phoneValid = false;

      if (!data.phone_number) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          message: "Phone number is required",
          path: ["phone_number"],
        });
      } else if (data.phone_number.length < 8) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          message: "Phone number too short",
          path: ["phone_number"],
        });
      } else {
        phoneValid = true;
      }

      if (emailValid || phoneValid) {
        const checks = await Promise.all([
          emailValid
            ? Repository.TenantRepo.checkFieldExists("email", data.email)
            : false,
          phoneValid
            ? Repository.TenantRepo.checkFieldExists(
                "phoneNumber",
                data.phone_number,
              )
            : false,
        ]);

        if (checks[0]) {
          ctx.addIssue({
            code: z.ZodIssueCode.custom,
            message: "Email already exists",
            path: ["email"],
          });
        }

        if (checks[1]) {
          ctx.addIssue({
            code: z.ZodIssueCode.custom,
            message: "Phone number already exists",
            path: ["phone_number"],
          });
        }
      }
    }

    const startDate = new Date(data.start_date);
    const endDate = new Date(data.end_date);

    const startValid = !isNaN(startDate.getTime());
    const endValid = !isNaN(endDate.getTime());

    if (!startValid) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        message: "Invalid start date",
        path: ["start_date"],
      });
    }

    if (!endValid) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        message: "Invalid end date",
        path: ["end_date"],
      });
    }

    if (startValid && endValid && startDate >= endDate) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        message: "End date must be after start date",
        path: ["end_date"],
      });
    }
  });

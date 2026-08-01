import { z } from "zod";

export const createExpenseSchema = z.object({
  amount: z.coerce.number().positive("Amount must be a positive number"),
  description: z
    .string()
    .trim()
    .min(3, "Description must be at least 3 characters"),
  date: z
    .string()
    .refine((val) => !isNaN(Date.parse(val)), "Invalid date format"),
  property: z.string().optional().nullable(),
  id: z.string().optional(),
});

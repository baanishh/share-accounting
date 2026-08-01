import { z } from "zod";
import Repository from "../database/repository";

export const createPropertySchema = z
  .object({
    property_name: z.string().min(3, "Property name must be at least 3 characters"),

    property_type: z.enum(["0","1", "2", "3", "4", "5", "6", "7"]),

    location: z.string().min(1, "Please enter a location."),

    owner_name: z.string().optional(),

    total_units: z.string().min(1, "At least 1 unit required"),

    external_units: z.string().optional(),

    description: z.string().optional(),

    images: z.array(z.string()).optional(),

    id: z.string().optional(),
  })
  .superRefine(async (data, ctx) => {
   
  });

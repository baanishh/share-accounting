import mongoose, { Schema, Document } from "mongoose";
import Types from "mongoose"


export interface ITenant extends Document {
  fullName: string;
  phoneNumber: string;
  address?: string;
  email:string;
  isDeleted: Number
}

export interface CreateTenantDTO {
  fullName: string;
  phoneNumber: string;
  address?: string;
  email:string;
  isDeleted: Number;
}

const tenantSchema = new Schema<ITenant>(
  {
    fullName: { type: String, required: true },
    phoneNumber: { type: String, required: true },
    address: String,
    email:String,
    isDeleted: { type: Number, default: 0},
  },
  { timestamps: true }
);

// ── Indexes ───────────────────────────────────────────────────────────────────
tenantSchema.index({ isDeleted: 1, createdAt: -1 });
tenantSchema.index({ fullName: 1 });
tenantSchema.index({ email: 1 });

export const Tenant = mongoose.model<ITenant>("Tenant", tenantSchema);

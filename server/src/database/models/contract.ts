import mongoose, { Schema, Document } from "mongoose";

export interface IContractUnit {
  unit: mongoose.Types.ObjectId;
}

export interface IContract extends Document {
  tenant: mongoose.Types.ObjectId;
  property: mongoose.Types.ObjectId;
  units: IContractUnit[];
  startDate: Date;
  endDate: Date;
  rentAmount: number;
  securityDeposit?: number;
  securityDepositDate?: Date;
  securityDepositStatus?: string;
  securityDepositBalance?: number;
  adminFee?: number;
  adminFeeDate?: Date;
  adminFeeStatus?: string;
  adminFeeBalance?: number;
  paymentFrequency: string;
  status: string;
  vatEnabled: number;
  vatAmount?: number;
  vatMode?: "installment" | "upfront";
  totalAmount: number;
  remarks: string;
  facilities: string[];
  unitPrice: number;
  totalMonths: number;
  description: string;
  contractName: string
  isDeleted?: number;
}

export interface CreateContractDTO {
  tenant: mongoose.Types.ObjectId | string;
  property: mongoose.Types.ObjectId | string;
  units: { unit: mongoose.Types.ObjectId | string }[];
  startDate: Date;
  endDate: Date;
  rentAmount: number;
  securityDeposit?: number;
  securityDepositDate?: Date;
  securityDepositStatus?: string;
  securityDepositBalance?: number;
  adminFee?: number;
  adminFeeDate?: Date;
  adminFeeStatus?: string;
  adminFeeBalance?: number;
  paymentFrequency?: string;
  status?: string;
  vatEnabled: number;
  vatAmount?: number;
  vatMode?: "installment" | "upfront";
  totalAmount: number;
  remarks: string;
  facilities: string[];
  unitPrice: number;
  totalMonths: number;
  description: string;
  contractName: string
  isDeleted?: number;
}

const contractSchema = new Schema<IContract>(
  {
    tenant: { type: Schema.Types.ObjectId, ref: "Tenant", required: true },
    property: { type: Schema.Types.ObjectId, ref: "Property", required: true },
    units: [
      {
        unit: { type: Schema.Types.ObjectId, ref: "Unit", required: true },
      },
    ],
    startDate: { type: Date, required: true },
    endDate: { type: Date, required: true },
    rentAmount: { type: Number, required: true, min: 0 },
    securityDeposit: { type: Number, min: 0 },
    securityDepositDate: { type: Date },
    securityDepositStatus: { type: String, default: "1" },
    securityDepositBalance: { type: Number, min: 0, default: 0 },
    adminFee: { type: Number, min: 0 },
    adminFeeDate: { type: Date },
    adminFeeStatus: { type: String, default: "1" },
    adminFeeBalance: { type: Number, min: 0, default: 0 },
    paymentFrequency: { type: String },
    status: { type: String, default: "1" },
    vatEnabled: { type: Number, default: 0 },
    vatAmount: { type: Number, min: 0 },
    vatMode: {
      type: String,
      enum: ["installment", "upfront"],
      default: "upfront",
    },
    totalAmount: { type: Number, required: true, min: 0 },
    remarks: { type: String },
    facilities: { type: [String], default: [] },
    unitPrice: { type: Number, required: true, min: 0 },
    totalMonths: { type: Number, required: true, min: 0 },
    description: { type: String },
    contractName: { type: String },
    isDeleted: { type: Number, default: 0,},
  },
  { timestamps: true }
);

// ── Indexes ───────────────────────────────────────────────────────────────────
contractSchema.index({ tenant: 1 });
contractSchema.index({ property: 1 });
contractSchema.index({ startDate: 1, endDate: 1 });
contractSchema.index({ createdAt: -1 });

export const Contract = mongoose.model<IContract>("Contract", contractSchema);
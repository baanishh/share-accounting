import mongoose, { Schema, Document } from "mongoose";

export interface IInstallment {
  periodLabel: string;
  amount: number;
  vatAmount?: number;
  totalAmount: number;
  balance?: number;
  dueDate: Date;
  paidDate?: Date;
  status: "0" | "1" | "2";
}

export interface IPayment extends Document {
  contract: mongoose.Types.ObjectId;
  grandTotal: number;
  installments: IInstallment[];
  invoiceDate?: Date;
}

export interface CreatePaymentDTO {
  contract: mongoose.Types.ObjectId | string;
  grandTotal: number;
  installments: IInstallment[];
  invoiceDate?: Date;
}

const installmentSchema = new Schema<IInstallment>(
  {
    periodLabel: { type: String, required: true },
    amount: { type: Number, required: true, min: 0 },
    vatAmount: { type: Number, min: 0 },
    totalAmount: { type: Number, required: true, min: 0 },
    balance: { type: Number, min: 0, default: 0 },
    dueDate: { type: Date, required: true },
    paidDate: { type: Date },
    status: {
      type: String,
      enum: ["0", "1", "2"],
      default: "1",
    },
  },
  { _id: false }
);

const paymentSchema = new Schema<IPayment>(
  {
    contract: {
      type: Schema.Types.ObjectId,
      ref: "Contract",
      required: true,
    },
    grandTotal: { type: Number, required: true, min: 0 },
    installments: [installmentSchema],
    invoiceDate: { type: Date, default: Date.now },
  },
  { timestamps: true }
);

// ── Indexes ───────────────────────────────────────────────────────────────────
paymentSchema.index({ contract: 1 }, { unique: true });
paymentSchema.index({ "installments.dueDate": 1 });
paymentSchema.index({ "installments.status": 1 });
paymentSchema.index({ createdAt: -1 });

export const Payment = mongoose.model<IPayment>("Payment", paymentSchema);
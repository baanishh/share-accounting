import mongoose, { Schema, Document } from "mongoose";

export interface IExpense extends Document {
  amount: number;
  description: string;
  date: Date;
  property?: mongoose.Types.ObjectId | null;
  isDeleted: number;
}

export interface CreateExpenseDTO {
  amount: number;
  description: string;
  date: Date;
  property?: string | null;
  isDeleted?: number;
}

const expenseSchema = new Schema<IExpense>(
  {
    amount: { type: Number, required: true },
    description: { type: String, required: true },
    date: { type: Date, required: true },
    property: { type: Schema.Types.ObjectId, ref: "Property", required: false, default: null },
    isDeleted: { type: Number, default: 0 },
  },
  { timestamps: true },
);

expenseSchema.index({ property: 1, date: -1 });
expenseSchema.index({ isDeleted: 1, date: -1 });
expenseSchema.index({ createdAt: -1 });

export const Expense = mongoose.model<IExpense>("Expense", expenseSchema);

import mongoose, { Schema, Document } from "mongoose";

export interface IUnit extends Document {
  property: mongoose.Types.ObjectId;
  unitNumber: string;
  capacity: number;
  occupiedCount: number;
  status: "1" | "2" | "3";
  isDeleted: Number;
}

export interface CreateUnitDTO {
  property: mongoose.Types.ObjectId;
  unitNumber: string;
  capacity: number;
  occupiedCount?: number;
  status?: "1" | "2" | "3";
  isDeleted?: number;
}

const unitSchema = new Schema<IUnit>(
  {
    property: {
      type: Schema.Types.ObjectId,
      ref: "Property",
      required: true,
    },
    unitNumber: {
      type: String,
      required: true,
    },
    capacity: {
      type: Number,
      required: true,
      default: 8,
      min: 1,
    },
    occupiedCount: {
      type: Number,
      default: 0,
      min: 0,
    },
    status: {
      type: String,
      enum: ["1", "2", "3"],
      default: "1",
    },
    isDeleted: {
      type: Number,
      default: 0,
    },
  },
  { timestamps: true },
);

// ── Indexes ───────────────────────────────────────────────────────────────────
unitSchema.index({ property: 1, isDeleted: 1 });
unitSchema.index({ status: 1 });
unitSchema.index({ createdAt: -1 });
unitSchema.index({ property: 1, status: 1, isDeleted: 1 });

export const Unit = mongoose.model<IUnit>("Unit", unitSchema);

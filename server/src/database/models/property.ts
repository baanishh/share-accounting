import mongoose, { Schema, Document } from "mongoose";
import Types from "mongoose";

export interface IProperty extends Document {
  propertyName: string;
  propertyType: Number;
  location: string;
  ownerName: string;
  totalUnits: number;
  externalUnits?: number;
  description?: string;
  images?: string[];
  isDeleted: Number;
}

export interface CreatePropertyDTO {
  propertyName: string;
  propertyType: Number;
  location: string;
  ownerName: string;
  totalUnits: number;
  externalUnits?: number;
  description?: string;
  images?: string[];
  isDeleted: Number;
}

const propertySchema = new Schema<IProperty>(
  {
    propertyName: { type: String, required: true },

    propertyType: {
      type: Number,
      required: true,
      default : 0
    },

    location: { type: String, required: true },

    ownerName: { type: String, required: true },

    totalUnits: { type: Number, required: true },
    externalUnits: { type: Number, default: 0 },

    description: String,

    images: [String],
    isDeleted: { type: Number, default: 0 },
  },
  { timestamps: true },
);

// ── Indexes ───────────────────────────────────────────────────────────────────
propertySchema.index({ isDeleted: 1, createdAt: -1 });
propertySchema.index({ propertyName: 1 });

export const Property = mongoose.model<IProperty>("Property", propertySchema);

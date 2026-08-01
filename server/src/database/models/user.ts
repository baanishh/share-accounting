import mongoose, { Schema, Document } from "mongoose";

export enum UserRole {
  ADMIN = "Admin",
  ACCOUNTANT = "Accountant",
}

export interface IUser extends Document {
  username: string;
  password?: string;
  role: UserRole;
  isActive: number;
  createdAt: Date;
  updatedAt: Date;
}

const UserSchema: Schema = new Schema(
  {
    username: { type: String, required: true, unique: true },
    password: { type: String, required: true },
    role: { type: String, enum: Object.values(UserRole), default: UserRole.ACCOUNTANT },
    isActive: { type: Number, default: 1 },
  },
  { timestamps: true },
);

export const User = mongoose.model<IUser>("User", UserSchema);

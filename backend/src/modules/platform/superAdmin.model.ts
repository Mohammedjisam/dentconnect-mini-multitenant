import { Schema } from "mongoose";
import { masterConnection } from "../../config/masterDb";

export interface ISuperAdmin {
  fullName: string;
  email: string;
  passwordHash: string;
  isActive: boolean;
  createdAt?: Date;
  updatedAt?: Date;
}

const SuperAdminSchema = new Schema<ISuperAdmin>(
  {
    fullName: {
      type: String,
      required: true,
      trim: true,
    },
    email: {
      type: String,
      required: true,
      unique: true,
      trim: true,
      lowercase: true,
      index: true,
    },
    passwordHash: {
      type: String,
      required: true,
    },
    isActive: {
      type: Boolean,
      default: true,
    },
  },
  {
    timestamps: true,
  }
);

export const SuperAdmin = masterConnection.model<ISuperAdmin>(
  "SuperAdmin",
  SuperAdminSchema
);
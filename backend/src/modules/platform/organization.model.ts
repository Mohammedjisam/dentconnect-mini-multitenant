import { Schema } from "mongoose";
import { masterConnection } from "../../config/masterDb";

export interface IOrganization {
  name: string;
  slug: string;
  dbName: string;
  dbUri: string;
  status: "active" | "inactive";
  createdAt?: Date;
  updatedAt?: Date;
}

const OrganizationSchema = new Schema<IOrganization>(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },
    slug: {
      type: String,
      required: true,
      unique: true,
      trim: true,
      lowercase: true,
      index: true,
    },
    dbName: {
      type: String,
      required: true,
      unique: true,
      trim: true,
    },
    dbUri: {
      type: String,
      required: true,
      trim: true,
    },
    status: {
      type: String,
      enum: ["active", "inactive"],
      default: "active",
    },
  },
  {
    timestamps: true,
  }
);

export const Organization = masterConnection.model<IOrganization>(
  "Organization",
  OrganizationSchema
);
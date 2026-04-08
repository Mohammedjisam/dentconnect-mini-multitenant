import dotenv from "dotenv";

dotenv.config();

export const env = {
  PORT: Number(process.env.PORT || 5000),
  MASTER_MONGODB_URI: process.env.MASTER_MONGODB_URI as string,
  TENANT_MONGODB_BASE_URI: process.env.TENANT_MONGODB_BASE_URI as string,
  JWT_SECRET: process.env.JWT_SECRET as string,
};
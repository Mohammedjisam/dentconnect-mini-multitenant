import mongoose from "mongoose";
import { env } from "./env";

export const masterConnection = mongoose.createConnection(
  env.MASTER_MONGODB_URI
);

masterConnection.on("connected", () => {
  console.log("Master DB connected");
});

masterConnection.on("error", (error) => {
  console.error("Master DB connection error:", error);
});
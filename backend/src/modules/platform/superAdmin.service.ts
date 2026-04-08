import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { z } from "zod";
import { env } from "../../config/env";
import { SuperAdmin } from "./superAdmin.model";

const createSuperAdminSchema = z.object({
  fullName: z.string().min(2, "Full name is required").trim(),
  email: z.string().email("Valid email is required").trim().toLowerCase(),
  password: z.string().min(6, "Password must be at least 6 characters"),
});

const superAdminLoginSchema = z.object({
  email: z.string().email("Valid email is required").trim().toLowerCase(),
  password: z.string().min(1, "Password is required"),
});

export type CreateSuperAdminInput = z.infer<typeof createSuperAdminSchema>;
export type SuperAdminLoginInput = z.infer<typeof superAdminLoginSchema>;

export async function createSuperAdmin(rawInput: CreateSuperAdminInput) {
  const input = createSuperAdminSchema.parse(rawInput);

  const existing = await SuperAdmin.findOne({ email: input.email }).lean();

  if (existing) {
    throw new Error("Super admin email already exists");
  }

  const passwordHash = await bcrypt.hash(input.password, 10);

  const superAdmin = await SuperAdmin.create({
    fullName: input.fullName,
    email: input.email,
    passwordHash,
    isActive: true,
  });

  return {
    id: String(superAdmin._id),
    fullName: superAdmin.fullName,
    email: superAdmin.email,
    isActive: superAdmin.isActive,
    createdAt: superAdmin.createdAt,
    updatedAt: superAdmin.updatedAt,
  };
}

export async function loginSuperAdmin(rawInput: SuperAdminLoginInput) {
  const input = superAdminLoginSchema.parse(rawInput);

  const superAdmin = await SuperAdmin.findOne({
    email: input.email,
    isActive: true,
  });

  if (!superAdmin) {
    throw new Error("Invalid email or password");
  }

  const isPasswordValid = await bcrypt.compare(
    input.password,
    superAdmin.passwordHash
  );

  if (!isPasswordValid) {
    throw new Error("Invalid email or password");
  }

  const token = jwt.sign(
    {
      id: String(superAdmin._id),
      email: superAdmin.email,
      fullName: superAdmin.fullName,
      type: "super_admin",
    },
    env.JWT_SECRET,
    { expiresIn: "1d" }
  );

  return {
    token,
    superAdmin: {
      id: String(superAdmin._id),
      fullName: superAdmin.fullName,
      email: superAdmin.email,
    },
  };
}
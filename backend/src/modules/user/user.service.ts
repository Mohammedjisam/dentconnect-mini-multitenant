import bcrypt from "bcryptjs";
import { z } from "zod";
import { TenantRequest } from "../../middleware/resolveTenant";
import { getTenantConnection } from "../../core/tenant/tenantConnectionManager";
import { getTenantModels } from "../../core/tenant/tenantModelFactory";

const createUserSchema = z.object({
  fullName: z.string().min(2, "Full name is required").trim(),
  email: z.string().email("Valid email is required").trim().toLowerCase(),
  password: z.string().min(6, "Password must be at least 6 characters"),
  role: z.enum(["admin", "receptionist", "doctor"]),
});

export type CreateUserInput = z.infer<typeof createUserSchema>;

export async function createTenantUser(
  req: TenantRequest,
  rawInput: CreateUserInput
) {
  if (!req.tenant) {
    throw new Error("Tenant context missing");
  }

  const input = createUserSchema.parse(rawInput);

  const tenantConnection = await getTenantConnection(
    req.tenant.slug,
    req.tenant.dbUri
  );

  const { User } = getTenantModels(tenantConnection);

  const existingUser = await User.findOne({
    email: input.email,
  }).lean();

  if (existingUser) {
    throw new Error("User email already exists");
  }

  const passwordHash = await bcrypt.hash(input.password, 10);

  const user = await User.create({
    fullName: input.fullName,
    email: input.email,
    passwordHash,
    role: input.role,
    isActive: true,
  });

  return {
    id: String(user._id),
    fullName: user.fullName,
    email: user.email,
    role: user.role,
    isActive: user.isActive,
    createdAt: user.createdAt,
    updatedAt: user.updatedAt,
  };
}

export async function listTenantUsers(req: TenantRequest) {
  if (!req.tenant) {
    throw new Error("Tenant context missing");
  }

  const tenantConnection = await getTenantConnection(
    req.tenant.slug,
    req.tenant.dbUri
  );

  const { User } = getTenantModels(tenantConnection);

  const users = await User.find({}, { passwordHash: 0 })
    .sort({ createdAt: -1 })
    .lean();

  return users.map((user) => ({
    id: String(user._id),
    fullName: user.fullName,
    email: user.email,
    role: user.role,
    isActive: user.isActive,
    createdAt: user.createdAt,
    updatedAt: user.updatedAt,
  }));
}
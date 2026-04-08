import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { z } from "zod";
import { env } from "../../config/env";
import { TenantRequest } from "../../middleware/resolveTenant";
import { getTenantConnection } from "../../core/tenant/tenantConnectionManager";
import { getTenantModels } from "../../core/tenant/tenantModelFactory";

const loginSchema = z.object({
  email: z.string().email("Valid email is required").trim().toLowerCase(),
  password: z.string().min(1, "Password is required"),
});

export type LoginInput = z.infer<typeof loginSchema>;

export async function loginTenantUser(
  req: TenantRequest,
  rawInput: LoginInput
) {
  if (!req.tenant) {
    throw new Error("Tenant context missing");
  }

  const input = loginSchema.parse(rawInput);

  const tenantConnection = await getTenantConnection(
    req.tenant.slug,
    req.tenant.dbUri
  );

  const { User } = getTenantModels(tenantConnection);

  const user = await User.findOne({
    email: input.email,
    isActive: true,
  });

  if (!user) {
    throw new Error("Invalid email or password");
  }

  const isPasswordValid = await bcrypt.compare(
    input.password,
    user.passwordHash
  );

  if (!isPasswordValid) {
    throw new Error("Invalid email or password");
  }

  const token = jwt.sign(
    {
      id: String(user._id),
      email: user.email,
      fullName: user.fullName,
      role: user.role,
      tenantSlug: req.tenant.slug,
    },
    env.JWT_SECRET,
    { expiresIn: "1d" }
  );

  return {
    token,
    user: {
      id: String(user._id),
      fullName: user.fullName,
      email: user.email,
      role: user.role,
    },
    tenant: {
      id: req.tenant.id,
      name: req.tenant.name,
      slug: req.tenant.slug,
      dbName: req.tenant.dbName,
    },
  };
}
import bcrypt from "bcryptjs";
import { z } from "zod";
import { env } from "../../config/env";
import { Organization } from "./organization.model";
import { getTenantConnection } from "../../core/tenant/tenantConnectionManager";
import { getTenantModels } from "../../core/tenant/tenantModelFactory";

const createOrganizationSchema = z.object({
  name: z.string().min(2, "Organization name is required").trim(),
  slug: z
    .string()
    .min(2, "Slug is required")
    .regex(
      /^[a-z0-9-]+$/,
      "Slug can contain only lowercase letters, numbers, and hyphens"
    )
    .trim()
    .toLowerCase(),
  adminName: z.string().min(2, "Admin name is required").trim(),
  adminEmail: z.string().email("Valid admin email is required").trim().toLowerCase(),
  adminPassword: z.string().min(6, "Admin password must be at least 6 characters"),
});

export type CreateOrganizationInput = z.infer<typeof createOrganizationSchema>;

function buildTenantDbName(slug: string) {
  return `dentconnect_tenant_${slug.replace(/-/g, "_")}`;
}

function buildTenantDbUri(dbName: string) {
  return `${env.TENANT_MONGODB_BASE_URI}/${dbName}`;
}

function mapOrganization(org: any) {
  return {
    id: String(org._id),
    name: org.name,
    slug: org.slug,
    dbName: org.dbName,
    dbUri: org.dbUri,
    status: org.status,
    createdAt: org.createdAt,
    updatedAt: org.updatedAt,
  };
}

export async function createOrganization(rawInput: CreateOrganizationInput) {
  const input = createOrganizationSchema.parse(rawInput);

  const existingOrganization = await Organization.findOne({
    slug: input.slug,
  }).lean();

  if (existingOrganization) {
    throw new Error("Organization slug already exists");
  }

  const dbName = buildTenantDbName(input.slug);
  const dbUri = buildTenantDbUri(dbName);

  const existingDbName = await Organization.findOne({ dbName }).lean();
  if (existingDbName) {
    throw new Error("Tenant database name already exists");
  }

  const organization = await Organization.create({
    name: input.name,
    slug: input.slug,
    dbName,
    dbUri,
    status: "active",
  });

  try {
    const tenantConnection = await getTenantConnection(input.slug, dbUri);
    const { User } = getTenantModels(tenantConnection);

    const existingAdmin = await User.findOne({
      email: input.adminEmail,
    }).lean();

    if (existingAdmin) {
      throw new Error("Admin email already exists in tenant");
    }

    const passwordHash = await bcrypt.hash(input.adminPassword, 10);

    const adminUser = await User.create({
      fullName: input.adminName,
      email: input.adminEmail,
      passwordHash,
      role: "admin",
      isActive: true,
    });

    return {
      ...mapOrganization(organization),
      adminUser: {
        id: String(adminUser._id),
        fullName: adminUser.fullName,
        email: adminUser.email,
        role: adminUser.role,
        isActive: adminUser.isActive,
        createdAt: adminUser.createdAt,
        updatedAt: adminUser.updatedAt,
      },
    };
  } catch (error) {
    await Organization.deleteOne({ _id: organization._id });
    throw error;
  }
}

export async function listOrganizations() {
  const organizations = await Organization.find()
    .sort({ createdAt: -1 })
    .lean();

  return organizations.map(mapOrganization);
}

export async function getOrganizationUsersBySlug(slug: string) {
  const organization = await Organization.findOne({
    slug: slug.trim().toLowerCase(),
  }).lean();

  if (!organization) {
    throw new Error("Organization not found");
  }

  const tenantConnection = await getTenantConnection(
    organization.slug,
    organization.dbUri
  );

  const { User } = getTenantModels(tenantConnection);

  const users = await User.find({}, { passwordHash: 0 })
    .sort({ createdAt: -1 })
    .lean();

  return {
    organization: mapOrganization(organization),
    users: users.map((user) => ({
      id: String(user._id),
      fullName: user.fullName,
      email: user.email,
      role: user.role,
      isActive: user.isActive,
      createdAt: user.createdAt,
      updatedAt: user.updatedAt,
    })),
  };
}

export async function listOrganizationsWithSummary() {
  const organizations = await Organization.find()
    .sort({ createdAt: -1 })
    .lean();

  const results = await Promise.all(
    organizations.map(async (organization) => {
      const tenantConnection = await getTenantConnection(
        organization.slug,
        organization.dbUri
      );

      const { User, Patient } = getTenantModels(tenantConnection);

      const [totalUsers, adminCount, receptionistCount, doctorCount, patientCount] =
        await Promise.all([
          User.countDocuments(),
          User.countDocuments({ role: "admin" }),
          User.countDocuments({ role: "receptionist" }),
          User.countDocuments({ role: "doctor" }),
          Patient.countDocuments(),
        ]);

      return {
        ...mapOrganization(organization),
        stats: {
          totalUsers,
          adminCount,
          receptionistCount,
          doctorCount,
          patientCount,
        },
      };
    })
  );

  return results;
}

export async function listOrganizationsWithAllUsers() {
  const organizations = await Organization.find()
    .sort({ createdAt: -1 })
    .lean();

  const results = await Promise.all(
    organizations.map(async (organization) => {
      const tenantConnection = await getTenantConnection(
        organization.slug,
        organization.dbUri
      );

      const { User } = getTenantModels(tenantConnection);

      const users = await User.find({}, { passwordHash: 0 })
        .sort({ createdAt: -1 })
        .lean();

      return {
        ...mapOrganization(organization),
        users: users.map((user) => ({
          id: String(user._id),
          fullName: user.fullName,
          email: user.email,
          role: user.role,
          isActive: user.isActive,
          createdAt: user.createdAt,
          updatedAt: user.updatedAt,
        })),
      };
    })
  );

  return results;
}
import mongoose, { Connection } from "mongoose";

const tenantConnections = new Map<string, Connection>();

export async function getTenantConnection(
  tenantKey: string,
  tenantDbUri: string
): Promise<Connection> {
  const existingConnection = tenantConnections.get(tenantKey);

  if (existingConnection && existingConnection.readyState === 1) {
    return existingConnection;
  }

  if (existingConnection && existingConnection.readyState === 2) {
    return existingConnection;
  }

  const connection = await mongoose.createConnection(tenantDbUri).asPromise();

  connection.on("connected", () => {
    console.log(`Tenant DB connected: ${tenantKey}`);
  });

  connection.on("error", (error) => {
    console.error(`Tenant DB error [${tenantKey}]:`, error);
  });

  connection.on("disconnected", () => {
    console.log(`Tenant DB disconnected: ${tenantKey}`);
    tenantConnections.delete(tenantKey);
  });

  tenantConnections.set(tenantKey, connection);

  return connection;
}

export function getCachedTenantConnection(tenantKey: string): Connection | null {
  const connection = tenantConnections.get(tenantKey);

  if (!connection) return null;
  return connection;
}
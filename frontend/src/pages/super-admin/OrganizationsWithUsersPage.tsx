import { useEffect, useMemo, useState } from "react";
import { listOrganizationsWithAllUsersApi } from "../../api/platform.api";
import type { PlatformOrganizationWithUsers } from "../../types/platform";
import { getApiErrorMessage } from "../../utils/api";

export default function OrganizationsWithUsersPage() {
  const [organizations, setOrganizations] = useState<PlatformOrganizationWithUsers[]>([]);
  const [loading, setLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState("");
  const [search, setSearch] = useState("");

  async function loadOrganizationsWithUsers() {
    setLoading(true);
    setErrorMessage("");

    try {
      const data = await listOrganizationsWithAllUsersApi();
      setOrganizations(data);
    } catch (error) {
      setErrorMessage(getApiErrorMessage(error));
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadOrganizationsWithUsers();
  }, []);

  const filteredOrganizations = useMemo(() => {
    const keyword = search.trim().toLowerCase();

    if (!keyword) return organizations;

    return organizations.filter((org) => {
      const orgMatch =
        org.name.toLowerCase().includes(keyword) ||
        org.slug.toLowerCase().includes(keyword) ||
        (org.dbName || "").toLowerCase().includes(keyword);

      const userMatch = org.users.some((user) => {
        return (
          user.fullName.toLowerCase().includes(keyword) ||
          user.email.toLowerCase().includes(keyword) ||
          user.role.toLowerCase().includes(keyword)
        );
      });

      return orgMatch || userMatch;
    });
  }, [organizations, search]);

  return (
    <div className="space-y-6">
      <div className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-slate-200">
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div>
            <h2 className="text-2xl font-bold text-slate-900">
              Organizations With Users
            </h2>
            <p className="mt-1 text-sm text-slate-600">
              Super admin full view of all organizations and their tenant users.
            </p>
          </div>

          <div className="flex gap-3">
            <input
              type="text"
              placeholder="Search org, email, user, role..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full rounded-xl border border-slate-300 px-4 py-2 outline-none focus:border-slate-900 md:w-80"
            />
            <button
              onClick={loadOrganizationsWithUsers}
              className="rounded-xl border border-slate-300 px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50"
            >
              Refresh
            </button>
          </div>
        </div>

        {errorMessage ? (
          <div className="mt-4 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
            {errorMessage}
          </div>
        ) : null}
      </div>

      {loading ? (
        <div className="rounded-2xl bg-white p-6 text-sm text-slate-600 shadow-sm ring-1 ring-slate-200">
          Loading organizations with users...
        </div>
      ) : filteredOrganizations.length === 0 ? (
        <div className="rounded-2xl bg-white p-6 text-sm text-slate-600 shadow-sm ring-1 ring-slate-200">
          No organizations found.
        </div>
      ) : (
        <div className="space-y-6">
          {filteredOrganizations.map((org) => (
            <div
              key={org.id}
              className="overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-slate-200"
            >
              <div className="border-b border-slate-200 bg-slate-50 px-6 py-4">
                <div className="flex flex-col gap-2 md:flex-row md:items-center md:justify-between">
                  <div>
                    <h3 className="text-xl font-semibold text-slate-900">
                      {org.name}
                    </h3>
                    <p className="mt-1 text-sm text-slate-600">
                      Slug: <span className="font-medium">{org.slug}</span>
                    </p>
                    <p className="text-sm text-slate-600">
                      DB Name: <span className="font-medium">{org.dbName || "-"}</span>
                    </p>
                  </div>

                  <div className="rounded-xl bg-white px-4 py-3 ring-1 ring-slate-200">
                    <p className="text-xs uppercase tracking-wide text-slate-500">
                      Total Users
                    </p>
                    <p className="text-2xl font-bold text-slate-900">
                      {org.users.length}
                    </p>
                  </div>
                </div>
              </div>

              {org.users.length === 0 ? (
                <div className="p-6 text-sm text-slate-600">
                  No users found for this organization.
                </div>
              ) : (
                <div className="overflow-x-auto">
                  <table className="min-w-full text-left text-sm">
                    <thead className="bg-white text-slate-600">
                      <tr>
                        <th className="px-4 py-3 font-medium">Full Name</th>
                        <th className="px-4 py-3 font-medium">Email</th>
                        <th className="px-4 py-3 font-medium">Role</th>
                        <th className="px-4 py-3 font-medium">Created At</th>
                      </tr>
                    </thead>
                    <tbody>
                      {org.users.map((user) => (
                        <tr key={user.id} className="border-t border-slate-200">
                          <td className="px-4 py-3 font-medium text-slate-900">
                            {user.fullName}
                          </td>
                          <td className="px-4 py-3 text-slate-700">{user.email}</td>
                          <td className="px-4 py-3 capitalize text-slate-700">
                            {user.role}
                          </td>
                          <td className="px-4 py-3 text-slate-700">
                            {user.createdAt
                              ? new Date(user.createdAt).toLocaleString()
                              : "-"}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
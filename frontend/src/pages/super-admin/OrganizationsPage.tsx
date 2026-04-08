import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { listOrganizationSummariesApi } from "../../api/platform.api";
import type { PlatformOrganizationSummary } from "../../types/platform";
import { getApiErrorMessage } from "../../utils/api";

export default function OrganizationsPage() {
  const [organizations, setOrganizations] = useState<PlatformOrganizationSummary[]>([]);
  const [loading, setLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState("");
  const [search, setSearch] = useState("");

  async function loadOrganizations() {
    setLoading(true);
    setErrorMessage("");

    try {
      const data = await listOrganizationSummariesApi();
      setOrganizations(data);
    } catch (error) {
      setErrorMessage(getApiErrorMessage(error));
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadOrganizations();
  }, []);

  const filteredOrganizations = useMemo(() => {
    const keyword = search.trim().toLowerCase();

    if (!keyword) return organizations;

    return organizations.filter((org) => {
      return (
        org.name.toLowerCase().includes(keyword) ||
        org.slug.toLowerCase().includes(keyword) ||
        (org.dbName || "").toLowerCase().includes(keyword)
      );
    });
  }, [organizations, search]);

  const totalOrganizations = organizations.length;
  const totalUsers = organizations.reduce((sum, item) => sum + item.userCount, 0);

  return (
    <div className="space-y-6">
      <div className="grid gap-4 md:grid-cols-3">
        <div className="rounded-2xl bg-white p-5 shadow-sm ring-1 ring-slate-200">
          <p className="text-sm text-slate-500">Total Organizations</p>
          <h2 className="mt-2 text-3xl font-bold text-slate-900">
            {totalOrganizations}
          </h2>
        </div>

        <div className="rounded-2xl bg-white p-5 shadow-sm ring-1 ring-slate-200">
          <p className="text-sm text-slate-500">Total Tenant Users</p>
          <h2 className="mt-2 text-3xl font-bold text-slate-900">{totalUsers}</h2>
        </div>

        <div className="rounded-2xl bg-white p-5 shadow-sm ring-1 ring-slate-200">
          <p className="text-sm text-slate-500">Quick Action</p>
          <Link
            to="/super-admin/organizations/new"
            className="mt-3 inline-block rounded-xl bg-slate-900 px-4 py-2 text-sm font-medium text-white"
          >
            Create Organization
          </Link>
        </div>
      </div>

      <div className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-slate-200">
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div>
            <h2 className="text-2xl font-bold text-slate-900">Organizations</h2>
            <p className="mt-1 text-sm text-slate-600">
              View all organizations created by platform super admin.
            </p>
          </div>

          <div className="flex gap-3">
            <input
              type="text"
              placeholder="Search by name, slug, db name..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full rounded-xl border border-slate-300 px-4 py-2 outline-none focus:border-slate-900 md:w-80"
            />
            <button
              onClick={loadOrganizations}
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

        <div className="mt-6 overflow-hidden rounded-2xl border border-slate-200">
          {loading ? (
            <div className="p-6 text-sm text-slate-600">Loading organizations...</div>
          ) : filteredOrganizations.length === 0 ? (
            <div className="p-6 text-sm text-slate-600">No organizations found.</div>
          ) : (
            <div className="overflow-x-auto">
              <table className="min-w-full text-left text-sm">
                <thead className="bg-slate-50 text-slate-600">
                  <tr>
                    <th className="px-4 py-3 font-medium">Organization</th>
                    <th className="px-4 py-3 font-medium">Slug</th>
                    <th className="px-4 py-3 font-medium">DB Name</th>
                    <th className="px-4 py-3 font-medium">Users</th>
                    <th className="px-4 py-3 font-medium">Created</th>
                    <th className="px-4 py-3 font-medium">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredOrganizations.map((org) => (
                    <tr key={org.id} className="border-t border-slate-200">
                      <td className="px-4 py-3 font-medium text-slate-900">
                        {org.name}
                      </td>
                      <td className="px-4 py-3 text-slate-700">{org.slug}</td>
                      <td className="px-4 py-3 text-slate-700">{org.dbName || "-"}</td>
                      <td className="px-4 py-3 text-slate-700">{org.userCount}</td>
                      <td className="px-4 py-3 text-slate-700">
                        {org.createdAt
                          ? new Date(org.createdAt).toLocaleString()
                          : "-"}
                      </td>
                      <td className="px-4 py-3">
                        <Link
                          to={`/super-admin/organizations/${org.slug}/users`}
                          className="rounded-lg bg-slate-900 px-3 py-2 text-xs font-medium text-white"
                        >
                          View Users
                        </Link>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { getOrganizationUsersBySlugApi } from "../../api/platform.api";
import type { OrganizationUsersResponse } from "../../types/platform";
import { getApiErrorMessage } from "../../utils/api";

export default function OrganizationUsersPage() {
  const { slug = "" } = useParams();

  const [data, setData] = useState<OrganizationUsersResponse>({
    organization: null,
    users: [],
  });
  const [loading, setLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState("");

  async function loadOrganizationUsers() {
    if (!slug) return;

    setLoading(true);
    setErrorMessage("");

    try {
      const result = await getOrganizationUsersBySlugApi(slug);
      setData(result);
    } catch (error) {
      setErrorMessage(getApiErrorMessage(error));
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadOrganizationUsers();
  }, [slug]);

  return (
    <div className="space-y-6">
      <div className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-slate-200">
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div>
            <h2 className="text-2xl font-bold text-slate-900">
              Organization Users
            </h2>
            <p className="mt-1 text-sm text-slate-600">
              Tenant admin and users for organization slug:{" "}
              <span className="font-semibold">{slug}</span>
            </p>
          </div>

          <div className="flex gap-3">
            <button
              onClick={loadOrganizationUsers}
              className="rounded-xl border border-slate-300 px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50"
            >
              Refresh
            </button>

            <Link
              to="/super-admin/organizations"
              className="rounded-xl bg-slate-900 px-4 py-2 text-sm font-medium text-white"
            >
              Back to Organizations
            </Link>
          </div>
        </div>
      </div>

      {data.organization ? (
        <div className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-slate-200">
          <h3 className="text-lg font-semibold text-slate-900">
            {data.organization.name}
          </h3>
          <div className="mt-3 grid gap-3 md:grid-cols-3">
            <div className="rounded-xl border border-slate-200 p-4">
              <p className="text-xs uppercase tracking-wide text-slate-500">
                Slug
              </p>
              <p className="mt-1 font-medium text-slate-900">
                {data.organization.slug}
              </p>
            </div>

            <div className="rounded-xl border border-slate-200 p-4">
              <p className="text-xs uppercase tracking-wide text-slate-500">
                DB Name
              </p>
              <p className="mt-1 font-medium text-slate-900">
                {data.organization.dbName || "-"}
              </p>
            </div>

            <div className="rounded-xl border border-slate-200 p-4">
              <p className="text-xs uppercase tracking-wide text-slate-500">
                Total Users
              </p>
              <p className="mt-1 font-medium text-slate-900">
                {data.users.length}
              </p>
            </div>
          </div>
        </div>
      ) : null}

      {errorMessage ? (
        <div className="rounded-2xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">
          {errorMessage}
        </div>
      ) : null}

      <div className="overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-slate-200">
        {loading ? (
          <div className="p-6 text-sm text-slate-600">Loading organization users...</div>
        ) : data.users.length === 0 ? (
          <div className="p-6 text-sm text-slate-600">
            No users found for this organization.
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="min-w-full text-left text-sm">
              <thead className="bg-slate-50 text-slate-600">
                <tr>
                  <th className="px-4 py-3 font-medium">Full Name</th>
                  <th className="px-4 py-3 font-medium">Email</th>
                  <th className="px-4 py-3 font-medium">Role</th>
                  <th className="px-4 py-3 font-medium">Created At</th>
                </tr>
              </thead>
              <tbody>
                {data.users.map((user) => (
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
    </div>
  );
}
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { createOrganizationApi } from "../../api/platform.api";
import type { CreateOrganizationPayload } from "../../types/platform";
import { getApiErrorMessage } from "../../utils/api";

const initialForm: CreateOrganizationPayload = {
  name: "",
  slug: "",
  adminName: "",
  adminEmail: "",
  adminPassword: "",
};

export default function NewOrganizationPage() {
  const navigate = useNavigate();

  const [form, setForm] = useState<CreateOrganizationPayload>(initialForm);
  const [loading, setLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  function updateField<K extends keyof CreateOrganizationPayload>(
    key: K,
    value: CreateOrganizationPayload[K]
  ) {
    setForm((prev) => ({ ...prev, [key]: value }));
  }

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setErrorMessage("");
    setLoading(true);

    try {
      const result = await createOrganizationApi(form);
      navigate(`/super-admin/organizations/${result.slug}/users`, {
        replace: true,
      });
    } catch (error) {
      setErrorMessage(getApiErrorMessage(error));
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-slate-200">
      <h2 className="text-2xl font-bold text-slate-900">Create Organization</h2>
      <p className="mt-1 text-sm text-slate-600">
        Create a new tenant organization and its first admin user from super admin side.
      </p>

      <form onSubmit={handleSubmit} className="mt-6 space-y-6">
        <div className="rounded-2xl border border-slate-200 p-4">
          <h3 className="text-lg font-semibold text-slate-900">
            Organization Details
          </h3>

          <div className="mt-4 space-y-4">
            <div>
              <label className="mb-1 block text-sm font-medium text-slate-700">
                Organization Name
              </label>
              <input
                type="text"
                value={form.name}
                onChange={(e) => updateField("name", e.target.value)}
                placeholder="City Tooth Dental"
                className="w-full rounded-xl border border-slate-300 px-4 py-3 outline-none focus:border-slate-900"
                required
              />
            </div>

            <div>
              <label className="mb-1 block text-sm font-medium text-slate-700">
                Slug
              </label>
              <input
                type="text"
                value={form.slug}
                onChange={(e) => updateField("slug", e.target.value)}
                placeholder="city-tooth"
                className="w-full rounded-xl border border-slate-300 px-4 py-3 outline-none focus:border-slate-900"
                required
              />
              <p className="mt-1 text-xs text-slate-500">
                This will be used as the tenant slug.
              </p>
            </div>
          </div>
        </div>

        <div className="rounded-2xl border border-slate-200 p-4">
          <h3 className="text-lg font-semibold text-slate-900">
            Tenant Admin Details
          </h3>

          <div className="mt-4 space-y-4">
            <div>
              <label className="mb-1 block text-sm font-medium text-slate-700">
                Admin Full Name
              </label>
              <input
                type="text"
                value={form.adminName}
                onChange={(e) => updateField("adminName", e.target.value)}
                placeholder="City Admin"
                className="w-full rounded-xl border border-slate-300 px-4 py-3 outline-none focus:border-slate-900"
                required
              />
            </div>

            <div>
              <label className="mb-1 block text-sm font-medium text-slate-700">
                Admin Email
              </label>
              <input
                type="email"
                value={form.adminEmail}
                onChange={(e) => updateField("adminEmail", e.target.value)}
                placeholder="admin@citytooth.com"
                className="w-full rounded-xl border border-slate-300 px-4 py-3 outline-none focus:border-slate-900"
                required
              />
            </div>

            <div>
              <label className="mb-1 block text-sm font-medium text-slate-700">
                Admin Password
              </label>
              <input
                type="password"
                value={form.adminPassword}
                onChange={(e) => updateField("adminPassword", e.target.value)}
                placeholder="123456"
                className="w-full rounded-xl border border-slate-300 px-4 py-3 outline-none focus:border-slate-900"
                required
              />
            </div>
          </div>
        </div>

        {errorMessage ? (
          <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
            {errorMessage}
          </div>
        ) : null}

        <div className="flex gap-3">
          <button
            type="submit"
            disabled={loading}
            className="rounded-xl bg-slate-900 px-4 py-3 font-medium text-white hover:bg-slate-800 disabled:opacity-60"
          >
            {loading ? "Creating..." : "Create Organization"}
          </button>

          <button
            type="button"
            onClick={() => navigate("/super-admin/organizations")}
            className="rounded-xl border border-slate-300 px-4 py-3 font-medium text-slate-700 hover:bg-slate-50"
          >
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
}
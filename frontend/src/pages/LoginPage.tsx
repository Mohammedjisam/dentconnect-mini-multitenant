import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { loginApi } from "../api/auth.api";
import { saveAuthSession, setTenantSlug } from "../storage/authStorage";
import { getApiErrorMessage } from "../utils/api";

export default function LoginPage() {
  const navigate = useNavigate();

  const [tenantSlug, setTenantSlugState] = useState(
    localStorage.getItem("dentconnect_tenant_slug") || ""
  );
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setErrorMessage("");

    if (!tenantSlug.trim()) {
      setErrorMessage("Tenant slug is required");
      return;
    }

    setLoading(true);

    try {
      const result = await loginApi({
        email,
        password,
        tenantSlug: tenantSlug.trim(),
      });

      saveAuthSession({
        token: result.token,
        user: result.user,
        tenantSlug: tenantSlug.trim(),
        tenantName: result.tenant?.name || "",
      });

      setTenantSlug(tenantSlug.trim());
      navigate("/dashboard", { replace: true });
    } catch (error) {
      setErrorMessage(getApiErrorMessage(error));
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen bg-slate-100 px-4 py-10">
      <div className="mx-auto max-w-md rounded-2xl bg-white p-8 shadow-sm ring-1 ring-slate-200">
        <div className="mb-6 text-center">
          <h1 className="text-3xl font-bold text-slate-900">DentConnect Mini</h1>
          <p className="mt-2 text-sm text-slate-600">
            Multi-tenant dental clinic frontend
          </p>
        </div>

        <div className="mb-4 rounded-xl border border-blue-100 bg-blue-50 p-4 text-sm text-blue-800">
          <p className="font-medium">Testing tip</p>
          <p className="mt-1">
            Enter the tenant slug here directly, for example:{" "}
            <span className="font-semibold">smile-care</span>
          </p>
        </div>

        <div className="mb-6 rounded-xl border border-slate-200 bg-slate-50 p-4">
          <p className="text-sm font-medium text-slate-800">Platform Super Admin</p>
          <p className="mt-1 text-sm text-slate-600">
            Login separately to manage organizations and tenant admin creation.
          </p>
          <Link
            to="/super-admin/login"
            className="mt-3 inline-block rounded-xl bg-slate-900 px-4 py-2 text-sm font-medium text-white"
          >
            Open Super Admin Login
          </Link>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="mb-1 block text-sm font-medium text-slate-700">
              Tenant Slug
            </label>
            <input
              type="text"
              value={tenantSlug}
              onChange={(e) => setTenantSlugState(e.target.value)}
              placeholder="smile-care"
              className="w-full rounded-xl border border-slate-300 px-4 py-3 outline-none transition focus:border-slate-900"
            />
          </div>

          <div>
            <label className="mb-1 block text-sm font-medium text-slate-700">
              Email
            </label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="admin@smilecare.com"
              className="w-full rounded-xl border border-slate-300 px-4 py-3 outline-none transition focus:border-slate-900"
            />
          </div>

          <div>
            <label className="mb-1 block text-sm font-medium text-slate-700">
              Password
            </label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="123456"
              className="w-full rounded-xl border border-slate-300 px-4 py-3 outline-none transition focus:border-slate-900"
            />
          </div>

          {errorMessage ? (
            <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
              {errorMessage}
            </div>
          ) : null}

          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-xl bg-slate-900 px-4 py-3 font-medium text-white transition hover:bg-slate-800 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {loading ? "Logging in..." : "Login"}
          </button>
        </form>
      </div>
    </div>
  );
}
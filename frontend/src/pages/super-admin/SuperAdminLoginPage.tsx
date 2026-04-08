import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { loginSuperAdminApi } from "../../api/platform.api";
import { saveSuperAdminSession } from "../../storage/superAdminStorage";
import { getApiErrorMessage } from "../../utils/api";

export default function SuperAdminLoginPage() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("superadmin@dentconnect.com");
  const [password, setPassword] = useState("123456");
  const [loading, setLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setErrorMessage("");
    setLoading(true);

    try {
      const result = await loginSuperAdminApi({
        email,
        password,
      });

      saveSuperAdminSession({
        token: result.token,
        user: result.user,
      });

      navigate("/super-admin/organizations", { replace: true });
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
          <h1 className="text-3xl font-bold text-slate-900">
            Super Admin Login
          </h1>
          <p className="mt-2 text-sm text-slate-600">
            Platform-level access for organizations and tenant admin setup
          </p>
        </div>

        <div className="mb-6 rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-800">
          <p className="font-medium">One-time setup note</p>
          <p className="mt-1">
            First create the initial super admin once using your Postman seed API,
            then use this login page.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="mb-1 block text-sm font-medium text-slate-700">
              Email
            </label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full rounded-xl border border-slate-300 px-4 py-3 outline-none focus:border-slate-900"
              placeholder="superadmin@dentconnect.com"
              required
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
              className="w-full rounded-xl border border-slate-300 px-4 py-3 outline-none focus:border-slate-900"
              placeholder="123456"
              required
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
            {loading ? "Logging in..." : "Login as Super Admin"}
          </button>
        </form>

        <div className="mt-6 text-center">
          <Link
            to="/login"
            className="text-sm font-medium text-slate-700 underline"
          >
            Go to Tenant Login
          </Link>
        </div>
      </div>
    </div>
  );
}
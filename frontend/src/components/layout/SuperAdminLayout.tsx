import { NavLink, Outlet, useNavigate } from "react-router-dom";
import {
  clearSuperAdminSession,
  getSuperAdminUser,
} from "../../storage/superAdminStorage";

export default function SuperAdminLayout() {
  const navigate = useNavigate();
  const user = getSuperAdminUser();

  function handleLogout() {
    clearSuperAdminSession();
    navigate("/super-admin/login", { replace: true });
  }

  const navClass = ({ isActive }: { isActive: boolean }) =>
    `block rounded-xl px-4 py-3 text-sm font-medium transition ${
      isActive
        ? "bg-slate-900 text-white"
        : "text-slate-700 hover:bg-slate-100"
    }`;

  return (
    <div className="min-h-screen bg-slate-100">
      <div className="mx-auto flex max-w-7xl flex-col gap-6 px-4 py-4 md:flex-row">
        <aside className="w-full rounded-2xl bg-white p-4 shadow-sm ring-1 ring-slate-200 md:sticky md:top-4 md:w-80 md:self-start">
          <div className="mb-6 border-b border-slate-200 pb-4">
            <h1 className="text-xl font-bold text-slate-900">
              DentConnect Super Admin
            </h1>
            <p className="mt-1 text-sm text-slate-600">
              Platform organization control
            </p>
            <p className="mt-3 text-xs text-slate-500">
              Logged in as <span className="font-semibold">{user?.fullName}</span>
            </p>
            <p className="text-xs text-slate-500">{user?.email}</p>
          </div>

          <nav className="space-y-2">
            <NavLink to="/super-admin/organizations" className={navClass}>
              Organizations
            </NavLink>

            <NavLink to="/super-admin/organizations/new" className={navClass}>
              Create Organization
            </NavLink>

            <NavLink to="/login" className={navClass}>
              Tenant Login
            </NavLink>
          </nav>

          <button
            onClick={handleLogout}
            className="mt-6 w-full rounded-xl border border-slate-300 px-4 py-3 text-sm font-medium text-slate-700 transition hover:bg-slate-50"
          >
            Logout
          </button>
        </aside>

        <main className="min-w-0 flex-1">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
import { NavLink, Outlet, useNavigate } from "react-router-dom";
import { clearAuthSession, getCurrentUser, getTenantName, getTenantSlug } from "../../storage/authStorage";
import { canCreatePatients, canManageUsers } from "../../utils/permissions";

export default function AppLayout() {
  const navigate = useNavigate();
  const user = getCurrentUser();
  const tenantSlug = getTenantSlug();
  const tenantName = getTenantName();

  function handleLogout() {
    clearAuthSession();
    navigate("/login", { replace: true });
  }

  const navLinkClass = ({ isActive }: { isActive: boolean }) =>
    `block rounded-xl px-4 py-3 text-sm font-medium transition ${
      isActive
        ? "bg-slate-900 text-white"
        : "text-slate-700 hover:bg-slate-100"
    }`;

  return (
    <div className="min-h-screen bg-slate-100">
      <div className="mx-auto flex max-w-7xl flex-col gap-6 px-4 py-4 md:flex-row">
        <aside className="w-full rounded-2xl bg-white p-4 shadow-sm ring-1 ring-slate-200 md:sticky md:top-4 md:w-72 md:self-start">
          <div className="mb-6 border-b border-slate-200 pb-4">
            <h1 className="text-xl font-bold text-slate-900">DentConnect Mini</h1>
            <p className="mt-1 text-sm text-slate-600">
              {tenantName || tenantSlug || "Tenant"}
            </p>
            <p className="mt-2 text-xs text-slate-500">
              Logged in as <span className="font-semibold">{user?.fullName}</span>
            </p>
            <p className="text-xs uppercase tracking-wide text-slate-500">
              Role: {user?.role}
            </p>
          </div>

          <nav className="space-y-2">
            <NavLink to="/dashboard" className={navLinkClass}>
              Dashboard
            </NavLink>

            <NavLink to="/patients" className={navLinkClass}>
              Patients
            </NavLink>

            {canCreatePatients(user?.role) ? (
              <NavLink to="/patients/new" className={navLinkClass}>
                Create Patient
              </NavLink>
            ) : null}

            {canManageUsers(user?.role) ? (
              <>
                <NavLink to="/users" className={navLinkClass}>
                  Users
                </NavLink>
                <NavLink to="/users/new" className={navLinkClass}>
                  Create User
                </NavLink>
              </>
            ) : null}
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
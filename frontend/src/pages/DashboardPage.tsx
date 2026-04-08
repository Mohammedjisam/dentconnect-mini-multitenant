import { Link } from "react-router-dom";
import { getCurrentUser, getTenantSlug } from "../storage/authStorage";
import { canCreatePatients, canManageUsers } from "../utils/permissions";

export default function DashboardPage() {
  const user = getCurrentUser();
  const tenantSlug = getTenantSlug();

  return (
    <div className="space-y-6">
      <div className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-slate-200">
        <h2 className="text-2xl font-bold text-slate-900">Dashboard</h2>
        <p className="mt-2 text-slate-600">
          Welcome back, <span className="font-semibold">{user?.fullName}</span>.
        </p>
        <p className="mt-1 text-sm text-slate-500">
          Current tenant: <span className="font-medium">{tenantSlug}</span>
        </p>
        <p className="mt-1 text-sm text-slate-500">
          Role: <span className="font-medium uppercase">{user?.role}</span>
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        <div className="rounded-2xl bg-white p-5 shadow-sm ring-1 ring-slate-200">
          <p className="text-sm text-slate-500">Patients Module</p>
          <h3 className="mt-2 text-lg font-semibold text-slate-900">Manage Patients</h3>
          <p className="mt-2 text-sm text-slate-600">
            View the tenant patient list and add new patients based on your role.
          </p>
          <Link
            to="/patients"
            className="mt-4 inline-block rounded-xl bg-slate-900 px-4 py-2 text-sm font-medium text-white"
          >
            Open Patients
          </Link>
        </div>

        {canCreatePatients(user?.role) ? (
          <div className="rounded-2xl bg-white p-5 shadow-sm ring-1 ring-slate-200">
            <p className="text-sm text-slate-500">Patient Entry</p>
            <h3 className="mt-2 text-lg font-semibold text-slate-900">Create Patient</h3>
            <p className="mt-2 text-sm text-slate-600">
              Quickly register a new patient for this tenant clinic.
            </p>
            <Link
              to="/patients/new"
              className="mt-4 inline-block rounded-xl bg-slate-900 px-4 py-2 text-sm font-medium text-white"
            >
              New Patient
            </Link>
          </div>
        ) : null}

        {canManageUsers(user?.role) ? (
          <div className="rounded-2xl bg-white p-5 shadow-sm ring-1 ring-slate-200">
            <p className="text-sm text-slate-500">Tenant Users</p>
            <h3 className="mt-2 text-lg font-semibold text-slate-900">Manage Users</h3>
            <p className="mt-2 text-sm text-slate-600">
              Create and view tenant users such as receptionist and doctor.
            </p>
            <Link
              to="/users"
              className="mt-4 inline-block rounded-xl bg-slate-900 px-4 py-2 text-sm font-medium text-white"
            >
              Open Users
            </Link>
          </div>
        ) : null}
      </div>

      <div className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-slate-200">
        <h3 className="text-lg font-semibold text-slate-900">How this mini-project works</h3>
        <div className="mt-3 space-y-2 text-sm text-slate-600">
          <p>• Tenant slug is stored in localStorage for testing.</p>
          <p>• Every protected API call sends token + x-tenant-slug automatically.</p>
          <p>• UI visibility changes based on your logged-in role.</p>
        </div>
      </div>
    </div>
  );
}
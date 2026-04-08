import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { listPatientsApi } from "../../api/patient.api";
import type { Patient } from "../../types/patient";
import { getApiErrorMessage } from "../../utils/api";
import { getCurrentUser } from "../../storage/authStorage";
import { canCreatePatients } from "../../utils/permissions";

export default function PatientsPage() {
  const user = getCurrentUser();
  const [patients, setPatients] = useState<Patient[]>([]);
  const [loading, setLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState("");

  async function loadPatients() {
    setLoading(true);
    setErrorMessage("");

    try {
      const data = await listPatientsApi();
      setPatients(data);
    } catch (error) {
      setErrorMessage(getApiErrorMessage(error));
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadPatients();
  }, []);

  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-4 rounded-2xl bg-white p-6 shadow-sm ring-1 ring-slate-200 md:flex-row md:items-center">
        <div>
          <h2 className="text-2xl font-bold text-slate-900">Patients</h2>
          <p className="mt-1 text-sm text-slate-600">
            View all patients for the current tenant.
          </p>
        </div>

        <div className="flex gap-3">
          <button
            onClick={loadPatients}
            className="rounded-xl border border-slate-300 px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50"
          >
            Refresh
          </button>

          {canCreatePatients(user?.role) ? (
            <Link
              to="/patients/new"
              className="rounded-xl bg-slate-900 px-4 py-2 text-sm font-medium text-white"
            >
              Create Patient
            </Link>
          ) : null}
        </div>
      </div>

      {errorMessage ? (
        <div className="rounded-2xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">
          {errorMessage}
        </div>
      ) : null}

      <div className="overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-slate-200">
        {loading ? (
          <div className="p-6 text-sm text-slate-600">Loading patients...</div>
        ) : patients.length === 0 ? (
          <div className="p-6 text-sm text-slate-600">No patients found.</div>
        ) : (
          <div className="overflow-x-auto">
            <table className="min-w-full text-left text-sm">
              <thead className="bg-slate-50 text-slate-600">
                <tr>
                  <th className="px-4 py-3 font-medium">Full Name</th>
                  <th className="px-4 py-3 font-medium">Age</th>
                  <th className="px-4 py-3 font-medium">Gender</th>
                  <th className="px-4 py-3 font-medium">Phone</th>
                  <th className="px-4 py-3 font-medium">Address</th>
                </tr>
              </thead>
              <tbody>
                {patients.map((patient) => (
                  <tr key={patient.id} className="border-t border-slate-200">
                    <td className="px-4 py-3 font-medium text-slate-900">
                      {patient.fullName}
                    </td>
                    <td className="px-4 py-3 text-slate-700">{patient.age}</td>
                    <td className="px-4 py-3 capitalize text-slate-700">
                      {patient.gender}
                    </td>
                    <td className="px-4 py-3 text-slate-700">{patient.phone}</td>
                    <td className="px-4 py-3 text-slate-700">{patient.address}</td>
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
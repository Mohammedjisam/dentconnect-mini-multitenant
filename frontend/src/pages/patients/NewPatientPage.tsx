import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { createPatientApi } from "../../api/patient.api";
import { getApiErrorMessage } from "../../utils/api";
import type { CreatePatientPayload } from "../../types/patient";

const initialForm: CreatePatientPayload = {
  fullName: "",
  age: 0,
  gender: "male",
  phone: "",
  address: "",
};

export default function NewPatientPage() {
  const navigate = useNavigate();
  const [form, setForm] = useState<CreatePatientPayload>(initialForm);
  const [loading, setLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  function updateField<K extends keyof CreatePatientPayload>(
    key: K,
    value: CreatePatientPayload[K]
  ) {
    setForm((prev) => ({ ...prev, [key]: value }));
  }

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setErrorMessage("");
    setLoading(true);

    try {
      await createPatientApi({
        ...form,
        age: Number(form.age),
      });
      navigate("/patients", { replace: true });
    } catch (error) {
      setErrorMessage(getApiErrorMessage(error));
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-slate-200">
      <h2 className="text-2xl font-bold text-slate-900">Create Patient</h2>
      <p className="mt-1 text-sm text-slate-600">
        Add a patient to the current tenant database.
      </p>

      <form onSubmit={handleSubmit} className="mt-6 space-y-4">
        <div>
          <label className="mb-1 block text-sm font-medium text-slate-700">
            Full Name
          </label>
          <input
            type="text"
            value={form.fullName}
            onChange={(e) => updateField("fullName", e.target.value)}
            className="w-full rounded-xl border border-slate-300 px-4 py-3 outline-none focus:border-slate-900"
            required
          />
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          <div>
            <label className="mb-1 block text-sm font-medium text-slate-700">
              Age
            </label>
            <input
              type="number"
              value={form.age || ""}
              onChange={(e) => updateField("age", Number(e.target.value))}
              className="w-full rounded-xl border border-slate-300 px-4 py-3 outline-none focus:border-slate-900"
              required
              min={0}
            />
          </div>

          <div>
            <label className="mb-1 block text-sm font-medium text-slate-700">
              Gender
            </label>
            <select
              value={form.gender}
              onChange={(e) => updateField("gender", e.target.value as CreatePatientPayload["gender"])}
              className="w-full rounded-xl border border-slate-300 px-4 py-3 outline-none focus:border-slate-900"
            >
              <option value="male">Male</option>
              <option value="female">Female</option>
              <option value="other">Other</option>
            </select>
          </div>
        </div>

        <div>
          <label className="mb-1 block text-sm font-medium text-slate-700">
            Phone
          </label>
          <input
            type="text"
            value={form.phone}
            onChange={(e) => updateField("phone", e.target.value)}
            className="w-full rounded-xl border border-slate-300 px-4 py-3 outline-none focus:border-slate-900"
            required
          />
        </div>

        <div>
          <label className="mb-1 block text-sm font-medium text-slate-700">
            Address
          </label>
          <textarea
            value={form.address}
            onChange={(e) => updateField("address", e.target.value)}
            className="min-h-[120px] w-full rounded-xl border border-slate-300 px-4 py-3 outline-none focus:border-slate-900"
            required
          />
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
            {loading ? "Saving..." : "Save Patient"}
          </button>

          <button
            type="button"
            onClick={() => navigate("/patients")}
            className="rounded-xl border border-slate-300 px-4 py-3 font-medium text-slate-700 hover:bg-slate-50"
          >
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
}
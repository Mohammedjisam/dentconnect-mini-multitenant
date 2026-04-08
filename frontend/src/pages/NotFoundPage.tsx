import { Link } from "react-router-dom";
import { isAuthenticated } from "../storage/authStorage";

export default function NotFoundPage() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-slate-100 px-4">
      <div className="w-full max-w-md rounded-2xl bg-white p-8 text-center shadow-sm ring-1 ring-slate-200">
        <h1 className="text-3xl font-bold text-slate-900">404</h1>
        <p className="mt-2 text-slate-600">Page not found.</p>
        <Link
          to={isAuthenticated() ? "/dashboard" : "/login"}
          className="mt-6 inline-block rounded-xl bg-slate-900 px-4 py-3 font-medium text-white"
        >
          Go Back
        </Link>
      </div>
    </div>
  );
}
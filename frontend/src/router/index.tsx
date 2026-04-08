import { Navigate, createBrowserRouter } from "react-router-dom";
import AppLayout from "../components/layout/AppLayout";
import ProtectedRoute from "../components/auth/ProtectedRoute";
import PublicRoute from "../components/auth/PublicRoute";
import SuperAdminLayout from "../components/layout/SuperAdminLayout";
import SuperAdminProtectedRoute from "../components/auth/SuperAdminProtectedRoute";
import SuperAdminPublicRoute from "../components/auth/SuperAdminPublicRoute";

import LoginPage from "../pages/LoginPage";
import DashboardPage from "../pages/DashboardPage";
import PatientsPage from "../pages/patients/PatientsPage";
import NewPatientPage from "../pages/patients/NewPatientPage";
import UsersPage from "../pages/users/UsersPage";
import NewUserPage from "../pages/users/NewUserPage";
import NotFoundPage from "../pages/NotFoundPage";

import SuperAdminLoginPage from "../pages/super-admin/SuperAdminLoginPage";
import OrganizationsPage from "../pages/super-admin/OrganizationsPage";
import NewOrganizationPage from "../pages/super-admin/NewOrganizationPage";
import OrganizationUsersPage from "../pages/super-admin/OrganizationUsersPage";

import { isAuthenticated } from "../storage/authStorage";
import { isSuperAdminAuthenticated } from "../storage/superAdminStorage";

function RootRedirect() {
  if (isAuthenticated()) {
    return <Navigate to="/dashboard" replace />;
  }

  if (isSuperAdminAuthenticated()) {
    return <Navigate to="/super-admin/organizations" replace />;
  }

  return <Navigate to="/login" replace />;
}

export const router = createBrowserRouter([
  {
    path: "/",
    element: <RootRedirect />,
  },

  {
    path: "/login",
    element: (
      <PublicRoute>
        <LoginPage />
      </PublicRoute>
    ),
  },

  {
    path: "/super-admin/login",
    element: (
      <SuperAdminPublicRoute>
        <SuperAdminLoginPage />
      </SuperAdminPublicRoute>
    ),
  },

  {
    element: (
      <SuperAdminProtectedRoute>
        <SuperAdminLayout />
      </SuperAdminProtectedRoute>
    ),
    children: [
      {
        path: "/super-admin/organizations",
        element: <OrganizationsPage />,
      },
      {
        path: "/super-admin/organizations/new",
        element: <NewOrganizationPage />,
      },
      {
        path: "/super-admin/organizations/:slug/users",
        element: <OrganizationUsersPage />,
      },
    ],
  },

  {
    element: (
      <ProtectedRoute>
        <AppLayout />
      </ProtectedRoute>
    ),
    children: [
      {
        path: "/dashboard",
        element: <DashboardPage />,
      },
      {
        path: "/patients",
        element: <PatientsPage />,
      },
      {
        path: "/patients/new",
        element: (
          <ProtectedRoute allowedRoles={["admin", "receptionist"]}>
            <NewPatientPage />
          </ProtectedRoute>
        ),
      },
      {
        path: "/users",
        element: (
          <ProtectedRoute allowedRoles={["admin"]}>
            <UsersPage />
          </ProtectedRoute>
        ),
      },
      {
        path: "/users/new",
        element: (
          <ProtectedRoute allowedRoles={["admin"]}>
            <NewUserPage />
          </ProtectedRoute>
        ),
      },
    ],
  },

  {
    path: "*",
    element: <NotFoundPage />,
  },
]);
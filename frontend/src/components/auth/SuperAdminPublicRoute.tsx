import { Navigate } from "react-router-dom";
import { isSuperAdminAuthenticated } from "../../storage/superAdminStorage";

type SuperAdminPublicRouteProps = {
  children: React.ReactNode;
};

export default function SuperAdminPublicRoute({
  children,
}: SuperAdminPublicRouteProps) {
  if (isSuperAdminAuthenticated()) {
    return <Navigate to="/super-admin/organizations" replace />;
  }

  return <>{children}</>;
}
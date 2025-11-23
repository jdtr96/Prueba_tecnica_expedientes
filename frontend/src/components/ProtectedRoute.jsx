import { Navigate } from "react-router-dom";
import { useAuthStore } from "../context/authStore";

export default function ProtectedRoute({ children, allowedRoles }) {
  const token = useAuthStore((state) => state.token);
  const roles = useAuthStore((state) => state.roles);

  if (!token) return <Navigate to="/login" />;

  if (allowedRoles && !roles.some((r) => allowedRoles.includes(r)))
    return <Navigate to="/unauthorized" />;

  return children;
}

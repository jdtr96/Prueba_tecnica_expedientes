import { Navigate } from "react-router-dom";
import { useAuthStore } from "../context/authStore";

export default function RoleProtectedRoute({ children, allowed }) {
  const roles = useAuthStore((state) => state.roles);

  const tienePermiso = roles.some((r) => allowed.includes(r.rol_nombre));

  if (!tienePermiso) return <Navigate to="/not-authorized" />;

  return children;
}

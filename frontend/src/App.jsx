import { useEffect, useState } from "react";
import { BrowserRouter, Routes, Route, useNavigate } from "react-router-dom";

import Sidebar from "./components/Sidebar";
import ProtectedRoute from "./components/ProtectedRoute";
import RoleProtectedRoute from "./components/RoleProtectedRoute";

import { useAuthStore } from "./context/authStore";

import Dashboard from "./pages/Dashboard";
import Expedientes from "./pages/Expedientes";
import Indicios from "./pages/Indicios";
import Usuarios from "./pages/Usuarios";
import Roles from "./pages/Roles";
import AdminPage from "./pages/AdminPage";
// import UserPage from "./pages/UserPage";
// import SupervisorPage from "./pages/SupervisorPage";
import Login from "./pages/Login";
import Unauthorized from "./pages/Unauthorized";
import NotFound from "./pages/NotFound";
import ExpedientesRevision from "./pages/ExpedientesRevision";
import Reportes from "./pages/reporte";


export default function App() {
  const restoreSession = useAuthStore((state) => state.restoreSession);
  const token = useAuthStore((state) => state.token);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  // Restaurar sesión al montar la app
  useEffect(() => {
    restoreSession();
    setLoading(false);
  }, []);

  // Redirigir al login si no hay token
  useEffect(() => {
    if (!token && window.location.pathname !== "/login") {
      navigate("/login", { replace: true });
    }
  }, [token, navigate]);

  if (loading) return <div>Cargando...</div>;

  return (
    <div style={{ display: "flex" }}>
      {/* Sidebar solo si hay token */}
      {token && <Sidebar />}

      <main style={{ padding: 20, flex: 1 }}>
        <Routes>
          {/* Rutas públicas */}
          <Route path="/login" element={<Login />} />
          <Route path="/unauthorized" element={<Unauthorized />} />

          {/* Dashboard: todos los roles permitidos */}
          <Route
            path="/"
            element={
              <ProtectedRoute allowedRoles={["Admin", "TecnicoPrueba", "Coordinador", "Reportes"]}>
                <Dashboard />
              </ProtectedRoute>
            }
          />

          {/* Expedientes */}
          <Route
            path="/expedientes"
            element={
              <ProtectedRoute allowedRoles={["Admin", "TecnicoPrueba"]}>
                <Expedientes />
              </ProtectedRoute>
            }
          />

          {/* ExpedientesRevision */}
          <Route
            path="/expedientesrevision"
            element={
              <ProtectedRoute allowedRoles={["Admin", "Coordinador"]}>
                <ExpedientesRevision />
              </ProtectedRoute>
            }
          />

          {/* Reportes */}
          <Route
            path="/reportes"
            element={
              <ProtectedRoute allowedRoles={["Admin", "TecnicoPrueba", "Coordinador", "Reportes"]}>
                <Reportes />
              </ProtectedRoute>
            }
          />

          {/* Indicios */}
          {/* <Route
            path="/indicios"
            element={
              <ProtectedRoute allowedRoles={["Supervisor"]}>
                <Indicios />
              </ProtectedRoute>
            }
          /> */}

          {/* Usuarios */}
          {/* <Route
            path="/usuarios"
            element={
              <ProtectedRoute allowedRoles={["Coordinador"]}>
                <Usuarios />
              </ProtectedRoute>
            }
          /> */}

          {/* Roles */}
          {/* <Route
            path="/roles"
            element={
              <ProtectedRoute allowedRoles={["Coordinador"]}>
                <Roles />
              </ProtectedRoute>
            }
          /> */}

          {/* AdminPage */}
          {/* <Route
            path="/admin"
            element={
              <RoleProtectedRoute allowed={["Admin"]}>
                <AdminPage />
              </RoleProtectedRoute>
            }
          /> */}

  

          {/* Catch all */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
    </div>
  );
}

// En index.jsx, envolver App en BrowserRouter
/*
import React from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import App from './App';

createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </React.StrictMode>
);
*/

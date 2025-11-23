export const menuConfig = [
  {
    label: "Dashboard",
    path: "/",
    icon: "🏠",
    roles: ["Admin", "TecnicoPrueba", "Coordinador", "Reportes"]
  },
  {
    label: "Expedientes",
    path: "/expedientes",
    icon: "📂",
    roles: ["Admin", "TecnicoPrueba"]
  },
  {
    label: "Expedientes Para Revision",
    path: "/expedientesRevision",
    icon: "📂",
    roles: ["Admin", "Coordinador"]
  },
  {
    label: "Reportes",
    path: "/reportes",
    icon: "📂",
    roles: ["Admin", "Coordinador", "TecnicoPrueba", "Reportes"]
  },
//   {
//     label: "Indicios",
//     path: "/indicios",
//     icon: "🧪",
//     roles: ["Admin"]
//   },
//   {
//     label: "Usuarios",
//     path: "/usuarios",
//     icon: "👤",
//     roles: ["Admin"]
//   },
//   {
//     label: "Roles",
//     path: "/roles",
//     icon: "🛡️",
//     roles: ["Admin"]
//   }
];

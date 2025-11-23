import { Link, useLocation, useNavigate } from "react-router-dom";
import { useAuthStore } from "../context/authStore";
import { menuConfig } from "../config/menuConfig";
// import "./Sidebar.css"; // estilos extra opcionales

export default function Sidebar() {
  const user = useAuthStore((state) => state.user);
  const roles = useAuthStore((state) => state.roles);
  const logout = useAuthStore((state) => state.logout);
  const location = useLocation();
  const navigate = useNavigate();

  if (!user) return null;

  const allowedMenu = menuConfig.filter((item) =>
    item.roles.some((r) => roles.includes(r))
  );

  const handleLogout = () => {
    logout();
    navigate("/login", { replace: true });
  };

  return (
    <div className="sidebar d-flex flex-column p-3 text-white">
      <h3 className="text-center mb-4">Panel</h3>

      <ul className="nav nav-pills flex-column mb-auto">
        {allowedMenu.map((item) => (
          <li className="nav-item" key={item.path}>
            <Link
              to={item.path}
              className={`nav-link text-black ${
                location.pathname === item.path ? "active" : ""
              }`}
            >
              {item.icon && <span className="me-2">{item.icon}</span>}
              {item.label}
            </Link>
          </li>
        ))}
      </ul>

      <hr />

      <div className="dropdown">
        <button
          className="btn btn-secondary btn-sm w-100"
          onClick={handleLogout}
        >
          Cerrar sesión 
        </button>
      </div>
    </div>
  );
}


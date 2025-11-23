import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuthStore } from "../context/authStore";

export default function Login() {
  const login = useAuthStore((state) => state.login);
  const navigate = useNavigate();

  const [form, setForm] = useState({ username: "", password: "" });
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    try {
      await login(form.username, form.password);
      navigate("/"); // <-- navegación interna, no recarga la página
    } catch (err) {
      setError("Usuario o contraseña incorrectos");
      console.error(err);
    }
  };

  return (
    <div className="d-flex justify-content-center align-items-center vh-100 bg-light">
        <div className="card p-4 shadow" style={{ width: "100%", maxWidth: "400px" }}>
        <h3 className="text-center mb-4">Iniciar Sesión</h3>

        <form onSubmit={handleSubmit}>

            {/* Usuario */}
            <div className="mb-3">
            <input
                type="text"
                className="form-control"
                placeholder="Usuario"
                value={form.username}
                onChange={(e) => setForm({ ...form, username: e.target.value })}
                required
            />
            </div>

            {/* Contraseña */}
            <div className="mb-3">
            <input
                type="password"
                className="form-control"
                placeholder="Contraseña"
                value={form.password}
                onChange={(e) => setForm({ ...form, password: e.target.value })}
                required
            />
            </div>

            {/* Error */}
            {error && <p className="text-danger text-center">{error}</p>}

            {/* Botón */}
            <button type="submit" className="btn btn-primary w-100">
            Entrar
            </button>
        </form>
        </div>
    </div>
    );

}

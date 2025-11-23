import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:4000/api", // ⬅ AQUÍ SE CORRIGIÓ
});

// Enviar token automáticamente
api.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export default api;

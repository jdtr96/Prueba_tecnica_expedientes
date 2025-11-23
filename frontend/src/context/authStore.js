import { create } from "zustand";
import api from "../api/apiClient";

export const useAuthStore = create((set) => ({
  user: null,
  roles: [],
  token: null,

  login: async (username, password) => {
    const res = await api.post("/auth/login", { username, password });
    const { token, user } = res.data;

    localStorage.setItem("token", token);

    set({ token, user, roles: user.roles });
  },

  logout: () => {
    localStorage.removeItem("token");
    set({ user: null, roles: [], token: null });
  },

  restoreSession: () => {
    const token = localStorage.getItem("token");
    if (!token) return;

    const user = JSON.parse(localStorage.getItem("user")); // opcional
    set({ token, user, roles: user?.roles || [] });
  }
}));


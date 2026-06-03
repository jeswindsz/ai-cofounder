import { useEffect } from "react";
import api from "../api/axios";
import { useAuthStore } from "../store/auth.store";

export const useAuthInit = () => {
  const setAuth = useAuthStore((state) => state.setAuth);
  const logout = useAuthStore((state) => state.logout);

  useEffect(() => {
    const token = localStorage.getItem("token");

    if (!token) return;

    api
      .get("/auth/me")
      .then((res) => {
        setAuth(res.data, token);
      })
      .catch(() => {
        logout();
      });
  }, []);
};
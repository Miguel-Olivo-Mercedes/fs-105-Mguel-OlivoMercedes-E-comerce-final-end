import { useEffect, useState, useCallback } from "react";
import { login as apiLogin, me as apiMe, logout as apiLogout } from "../services/auth";

export function useAuthState() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // Recuperar sesión si hay token
  useEffect(() => {
    const token = localStorage.getItem("token");
    async function restore() {
      if (!token) { setLoading(false); return; }
      try {
        const u = await apiMe();
        setUser(u);
      } catch {
        apiLogout();
        setUser(null);
      } finally {
        setLoading(false);
      }
    }
    restore();
  }, []);

  const login = useCallback(async (email, password) => {
    const u = await apiLogin({ email, password });
    setUser(u);
    return u;
  }, []);

  const logout = useCallback(() => {
    apiLogout();
    setUser(null);
  }, []);

  return { user, loading, login, logout, setUser };
}

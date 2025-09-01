import { useEffect, useState, useCallback } from "react";
import auth from "../services/auth";

export default function useAuthState() {
  const [user, setUser] = useState(() => {
    try {
      const u = localStorage.getItem("user");
      return u ? JSON.parse(u) : null;
    } catch {
      return null;
    }
  });
  const [loading, setLoading] = useState(false);

  const isAuthed = !!localStorage.getItem("token");

  const refreshMe = useCallback(async () => {
    try {
      setLoading(true);
      const me = await auth.getMe();
      setUser(me);
      return me;
    } catch (err) {
      // Si hay 401 limpiar sesión
      localStorage.removeItem("token");
      localStorage.removeItem("user");
      setUser(null);
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  const login = useCallback(async (email, password) => {
    const u = await auth.login(email, password);
    setUser(u);
    return u;
  }, []);

  const logout = useCallback(() => {
    auth.logout();
    setUser(null);
  }, []);

  // Si hay token al cargar, intenta refrescar el usuario (opcional)
  useEffect(() => {
    const hasToken = !!localStorage.getItem("token");
    if (hasToken && !user) {
      refreshMe().catch(() => {}); // no bloquea la UI
    }
  }, []); // eslint-disable-line

  // Sincroniza entre pestañas/ventanas
  useEffect(() => {
    function onStorage(e) {
      if (e.key === "token" && !e.newValue) {
        setUser(null);
      }
      if (e.key === "user" && e.newValue) {
        try {
          setUser(JSON.parse(e.newValue));
        } catch {}
      }
    }
    window.addEventListener("storage", onStorage);
    return () => window.removeEventListener("storage", onStorage);
  }, []);

  return { user, isAuthed, loading, login, logout, refreshMe };
}

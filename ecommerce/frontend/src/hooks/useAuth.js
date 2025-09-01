import { useEffect, useState } from "react";
import auth from "../services/auth"; // usa getMe desde auth.js

export function useAuthState() {
  // Intenta cargar usuario desde localStorage para evitar parpadeos
  const [user, setUser] = useState(() => {
    try { return JSON.parse(localStorage.getItem("user") || "null"); }
    catch { return null; }
  });
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const token = localStorage.getItem("token");
    // Si hay token pero no usuario en memoria, consulta /users/me
    if (token && !user) {
      setLoading(true);
      auth.getMe()
        .then((u) => setUser(u))
        .catch(() => {/* token inválido o expirado */})
        .finally(() => setLoading(false));
    }
  }, []); // solo una vez al montar

  return { user, loading, isAuth: !!user, setUser };
}

// También como export default para quien haga import default
export default useAuthState;

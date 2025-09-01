import { useEffect, useState } from "react";
import auth from "../services/auth";

export function useAuthState() {
  const [user, setUser] = useState(() => {
    try { return JSON.parse(localStorage.getItem("user") || "null"); }
    catch { return null; }
  });
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (token && !user) {
      setLoading(true);
      auth.getMe().then(setUser).catch(()=>{}).finally(()=>setLoading(false));
    }
  }, []);

  return { user, loading, isAuth: !!user, setUser };
}

export default useAuthState;

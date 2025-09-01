import { Navigate, useLocation } from "react-router-dom";
import useAuthState from "../hooks/useAuth";

export default function RequireAuth({ children }) {
  const { isAuth, loading } = useAuthState();
  const loc = useLocation();
  if (loading) return null; // podría renderizar un spinner
  if (!isAuth) return <Navigate to="/login" state={{ from: loc }} replace />;
  return children;
}

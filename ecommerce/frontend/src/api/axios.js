import axios from "axios";

// Usa el proxy de Vite: toda petición a "/api" va al backend en 5000
const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || "/api",
});

// Añade token si existe
api.interceptors.request.use((config) => {
  const t = localStorage.getItem("token");
  if (t) config.headers.Authorization = `Bearer ${t}`;
  return config;
});

// Manejo de 401 centralizado opcional (no obliga a redirigir)
api.interceptors.response.use(
  (r) => r,
  (err) => {
    if (err?.response?.status === 401) {
      // Puedes limpiar sesión aquí si quieres que sea global:
      // localStorage.removeItem("token");
      // localStorage.removeItem("user");
    }
    return Promise.reject(err);
  }
);

export default api;

import axios from "axios";

const api = axios.create({
  // En dev: usa el proxy de Vite ('/api' → http://127.0.0.1:5000)
  // En prod: puedes setear VITE_API_URL
  baseURL: import.meta.env.VITE_API_URL || "/api",
});

api.interceptors.request.use((config) => {
  const t = localStorage.getItem("token");
  if (t) config.headers.Authorization = `Bearer ${t}`;
  return config;
});

export default api;

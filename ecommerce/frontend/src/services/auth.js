import api from "../api/axios";

async function login(email, password) {
  const { data } = await api.post("/auth/login", { email, password });
  // Guarda token + usuario para el resto de la app
  if (data?.access_token) localStorage.setItem("token", data.access_token);
  if (data?.user) localStorage.setItem("user", JSON.stringify(data.user));
  return data;
}

async function register(payload) {
  const { data } = await api.post("/auth/register", payload);
  if (data?.access_token) localStorage.setItem("token", data.access_token);
  if (data?.user) localStorage.setItem("user", JSON.stringify(data.user));
  return data;
}

function logout() {
  localStorage.removeItem("token");
  localStorage.removeItem("user");
}

async function getMe() {
  const { data } = await api.get("/users/me");
  // Opcional: refrescar user en localStorage
  localStorage.setItem("user", JSON.stringify(data));
  return data;
}

export default { login, register, logout, getMe };
export { login, register, logout, getMe };

import api from "../api/axios";

async function login(email, password) {
  const { data } = await api.post("/auth/login", { email, password });
  localStorage.setItem("token", data.access_token);
  localStorage.setItem("user", JSON.stringify(data.user));
  // Notificar a toda la app que cambió la sesión
  window.dispatchEvent(new Event("auth-changed"));
  return data.user;
}

async function register(name, email, password) {
  const { data } = await api.post("/auth/register", { name, email, password });
  return data;
}

function logout() {
  localStorage.removeItem("token");
  localStorage.removeItem("user");
  // Notificar a toda la app que cambió la sesión
  window.dispatchEvent(new Event("auth-changed"));
}

async function getMe() {
  const { data } = await api.get("/users/me");
  return data;
}

export default { login, register, logout, getMe };

import api from "../api/axios";

function saveSession({ access_token, user }) {
  if (access_token) localStorage.setItem("token", access_token);
  if (user) localStorage.setItem("user", JSON.stringify(user));
}

function clearSession() {
  localStorage.removeItem("token");
  localStorage.removeItem("user");
}

async function login(email, password) {
  const { data } = await api.post("/auth/login", { email, password });
  saveSession(data);
  return data.user;
}

async function register(name, email, password) {
  const { data } = await api.post("/auth/register", { name, email, password });
  // algunas APIs devuelven token al registrar; si no, omite saveSession
  if (data?.access_token) saveSession(data);
  return data;
}

async function getMe() {
  const { data } = await api.get("/users/me");
  // sincroniza el nombre si cambió en el backend
  if (data) localStorage.setItem("user", JSON.stringify(data));
  return data;
}

function logout() {
  clearSession();
}

export default { login, register, getMe, logout };

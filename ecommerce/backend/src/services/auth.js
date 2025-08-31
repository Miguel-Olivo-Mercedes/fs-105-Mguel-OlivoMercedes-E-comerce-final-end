import api from "../api/axios";

export async function register(data) {
  const res = await api.post("/api/auth/register", data);
  return res.data;
}

export async function login({ email, password }) {
  const res = await api.post("/api/auth/login", { email, password });
  const { access_token, user } = res.data;
  localStorage.setItem("token", access_token);
  return user;
}

export async function me() {
  const res = await api.get("/api/auth/me");
  return res.data;
}

export function logout() {
  localStorage.removeItem("token");
}

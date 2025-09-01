import api from "../api/axios";

export async function login(email, password) {
  const { data } = await api.post("/auth/login", { email, password });
  if (data?.access_token) localStorage.setItem("token", data.access_token);
  if (data?.user) localStorage.setItem("user", JSON.stringify(data.user));
  return data;
}
export async function register(payload) {
  const { data } = await api.post("/auth/register", payload);
  return data;
}
export async function getMe() {
  const { data } = await api.get("/users/me");
  localStorage.setItem("user", JSON.stringify(data));
  return data;
}
export function logout() {
  localStorage.removeItem("token");
  localStorage.removeItem("user");
}
export default { login, register, getMe, logout };

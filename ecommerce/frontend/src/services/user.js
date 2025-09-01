import api from "../api/axios";

export async function getMe() {
  const { data } = await api.get("/users/me");
  return data;
}

export async function updateMe(payload) {
  const { data } = await api.put("/users/me", payload);
  return data;
}

export async function deleteMe() {
  const { data } = await api.delete("/users/me");
  return data;
}

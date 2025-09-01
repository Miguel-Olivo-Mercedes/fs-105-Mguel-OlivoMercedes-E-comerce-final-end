import api from "../api/axios";

export async function listProducts() {
  const { data } = await api.get("/products");
  return data;
}

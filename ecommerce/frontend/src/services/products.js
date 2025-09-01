import api from "../api/axios";

export async function listProducts() {
  const { data } = await api.get("/products");
  return data;
}

export async function getProduct(id) {
  const { data } = await api.get(`/products/${id}`);
  return data;
}

import api from "../api/axios";

export async function getCart() {
  const { data } = await api.get("/cart");
  return data;
}

export async function addItem(product_id, qty = 1) {
  const { data } = await api.post("/cart/items", { product_id, qty });
  return data;
}

export async function updateItem(item_id, qty) {
  const { data } = await api.put(`/cart/items/${item_id}`, { qty });
  return data;
}

export async function deleteItem(item_id) {
  const { data } = await api.delete(`/cart/items/${item_id}`);
  return data;
}

export async function clearCart() {
  const { data } = await api.delete("/cart");
  return data;
}

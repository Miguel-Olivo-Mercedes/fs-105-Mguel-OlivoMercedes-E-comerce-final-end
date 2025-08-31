import api from "../api/axios";

export async function listProducts() { return (await api.get("/products")).data; }
export async function createProduct(data) { return (await api.post("/products", data)).data; }
export async function updateProduct(id, data) { return (await api.put(`/products/${id}`, data)).data; }
export async function deleteProduct(id) { return (await api.delete(`/products/${id}`)).data; }

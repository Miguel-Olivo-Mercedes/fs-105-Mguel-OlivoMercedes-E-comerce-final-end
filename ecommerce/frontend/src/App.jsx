import { useEffect, useState } from "react";
import { api } from "./api/axios";

export default function App() {
  const [status, setStatus] = useState("");
  const [products, setProducts] = useState([]);

  useEffect(() => {
    api.get("/api/auth/health")
      .then(r => setStatus(r.data.status))
      .catch(() => setStatus("error"));
    api.get("/api/products")
      .then(r => setProducts(r.data))
      .catch(() => setProducts([]));
  }, []);

  return (
    <div style={{padding: 24, fontFamily: "system-ui"}}>
      <h1>E-commerce (dev)</h1>
      <p>Backend health: <b>{status || "..."}</b></p>
      <h2>Productos</h2>
      {products.length === 0 ? <p>No hay productos aún.</p> : (
        <ul>{products.map(p => <li key={p.id}>{p.title} – {p.price} €</li>)}</ul>
      )}
    </div>
  );
}

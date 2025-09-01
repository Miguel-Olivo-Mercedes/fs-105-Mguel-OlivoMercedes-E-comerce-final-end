import { useEffect, useState } from "react";
import { listProducts } from "../services/products";
import { Link } from "react-router-dom";

export default function Catalog() {
  const [products, setProducts] = useState([]);
  const [err, setErr] = useState("");

  useEffect(() => {
    listProducts().then(setProducts).catch(() => setErr("No pude cargar productos"));
  }, []);

  if (err) return <div style={{padding:24, color:"#b00"}}>{err}</div>;

  return (
    <div style={{ padding: 24 }}>
      <h2>Catálogo</h2>
      <div style={{
        display:"grid",
        gridTemplateColumns:"repeat(auto-fill, minmax(180px, 1fr))",
        gap: 12
      }}>
        {products.map(p => (
          <div key={p.id} style={{ border:"1px solid #eee", borderRadius:8, padding:12 }}>
            <strong>{p.title}</strong>
            <div style={{ color:"#555" }}>${p.price}</div>
            <Link to={`/products/${p.id}`} style={{ fontSize:12 }}>ver</Link>
          </div>
        ))}
      </div>
    </div>
  );
}

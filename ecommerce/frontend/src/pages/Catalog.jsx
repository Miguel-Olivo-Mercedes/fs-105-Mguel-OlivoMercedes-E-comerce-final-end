import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { listProducts } from "../services/products";
import { imageForProduct } from "../assets/productImages";

export default function Catalog() {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    listProducts().then(setProducts).catch((e) => {
      console.error("Error listProducts:", e);
      alert("No se pudieron cargar los productos");
    });
  }, []);

  return (
    <div>
      <h2 style={{ margin: "8px 0 16px" }}>Catálogo</h2>
      <div style={{ display:"grid", gridTemplateColumns:"repeat(4, 1fr)", gap:16 }}>
        {products.map((p) => (
          <div key={p.id} style={{ padding: 12, borderRadius: 12 }}>
            <Link to={`/products/${p.id}`} style={{ textDecoration:"none", color:"inherit" }}>
              <div style={{ width:"100%", aspectRatio:"1 / 1", overflow:"hidden", borderRadius:12, marginBottom:8 }}>
                <img
                  src={imageForProduct(p.title)}
                  alt={p.title}
                  onError={(e)=>{ e.currentTarget.src="/vite.svg"; }}
                  style={{ width:"100%", height:"100%", objectFit:"cover" }}
                />
              </div>
              <div style={{ fontWeight: 600 }}>{p.title}</div>
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
}

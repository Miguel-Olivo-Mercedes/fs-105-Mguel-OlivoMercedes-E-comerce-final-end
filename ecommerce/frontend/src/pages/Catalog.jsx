import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { listProducts } from "../services/products";
import { addItem } from "../services/cart";
import { imageForProduct } from "../assets/productImages";

const CONTAINER = { maxWidth: 1120, margin: "0 auto", padding: 24 };

export default function Catalog() {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    (async () => {
      try { setProducts(await listProducts()); } catch {}
    })();
  }, []);

  async function add(pid) {
    try { await addItem(pid, 1); alert("Añadido al carrito"); } catch(e) { alert("Error al añadir"); }
  }

  return (
    <div style={CONTAINER}>
      {/* Título simple */}
      <div style={{display:"flex", alignItems:"center", marginBottom: 12}}>
        <h2 style={{margin:0}}>Catálogo</h2>
        <Link to="/" style={{ marginLeft:"auto" }}>← Volver al inicio</Link>
      </div>

      {/* 4 por fila, sin bordes blancos */}
      <div style={{
        display:"grid",
        gridTemplateColumns:"repeat(4, 1fr)",
        gap: 22
      }}>
        {products.map((p) => (
          <div key={p.id} style={{
            borderRadius: 14,           // sin borde
            padding: 12,
            background: "transparent"   // armoniza con el fondo
          }}>
            <Link to={`/products/${p.id}`} style={{ textDecoration:"none", color:"inherit" }}>
              <img
                src={imageForProduct(p)}
                alt={p.title}
                style={{
                  width:"100%",
                  height: 220,
                  objectFit:"cover",
                  borderRadius: 12,       // sin borde blanco
                  display:"block"
                }}
              />
              <h3 style={{ margin:"10px 0 4px" }}>{p.title}</h3>
            </Link>
            <div style={{ marginBottom: 10 }}>${p.price}</div>
            <button
              onClick={() => add(p.id)}
              style={{
                width:"100%", padding:"10px 12px",
                borderRadius:10,
                border:"1px solid #2d6a5a",
                background:"#2d6a5a", color:"#fff",
                cursor:"pointer"
              }}
            >
              Añadir
            </button>
          </div>
        ))}
      </div>

      {!products.length && <p>No hay productos.</p>}
    </div>
  );
}

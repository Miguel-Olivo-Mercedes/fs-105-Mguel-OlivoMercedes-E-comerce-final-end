import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { listProducts } from "../services/products";
import { addItem } from "../services/cart";
import { imageForProduct } from "../assets/productImages";

export default function Catalog() {
  const [products, setProducts] = useState([]);
  const [msg, setMsg] = useState("");

  useEffect(() => {
    (async () => {
      try {
        const data = await listProducts();
        setProducts(data);
      } catch {
        setMsg("No se pudo cargar el catálogo");
      }
    })();
  }, []);

  async function add(product_id) {
    try {
      await addItem(product_id, 1);
      setMsg("Producto agregado al carrito");
    } catch {
      setMsg("Inicia sesión para agregar al carrito");
    }
  }

  return (
    <div style={{ padding: 24 }}>
      <div style={{display:"flex",alignItems:"center",gap:12}}>
        <h2 style={{margin:0}}>Catálogo completo — Senda Sud</h2>
        <Link to="/" style={{marginLeft:"auto"}}>← Volver al inicio</Link>
      </div>
      {msg && <p style={{ color: "seagreen" }}>{msg}</p>}

      <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fit,minmax(220px,1fr))", gap:16 }}>
        {products.map((p) => (
          <div key={p.id} style={{ border:"1px solid #eee", borderRadius:12, padding:12 }}>
            <Link to={`/products/${p.id}`} style={{ textDecoration:"none", color:"inherit" }}>
              <img
                src={imageForProduct(p)}
                alt={`Senda Sud - ${p.title}`}
                style={{ width:"100%", height:180, objectFit:"cover", borderRadius:10, border:"1px solid #f2f2f2" }}
              />
              <h3 style={{ margin:"8px 0 4px" }}>{p.title}</h3>
            </Link>
            <p style={{ margin:"0 0 8px", fontWeight:600 }}>${p.price}</p>
            <button onClick={() => add(p.id)} style={{ width:"100%" }}>Añadir</button>
          </div>
        ))}
      </div>

      {!products.length && <p>No hay productos todavía.</p>}
    </div>
  );
}

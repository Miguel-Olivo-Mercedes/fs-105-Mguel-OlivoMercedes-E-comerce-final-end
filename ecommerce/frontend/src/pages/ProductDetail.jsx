import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { getProduct } from "../services/products";
import { addItem } from "../services/cart";
import { imageForProduct } from "../assets/productImages";

export default function ProductDetail() {
  const { id } = useParams();
  const [prod, setProd] = useState(null);
  const [loading, setLoading] = useState(true);
  const [msg, setMsg] = useState("");

  useEffect(() => {
    (async ()=>{
      try {
        const p = await getProduct(id);
        setProd(p);
      } catch (e) {
        setMsg("No se pudo cargar el producto");
      } finally {
        setLoading(false);
      }
    })();
  }, [id]);

  async function addToCart() {
    try {
      await addItem(prod.id, 1);
      setMsg("Producto agregado al carrito");
    } catch {
      setMsg("Debes iniciar sesión para agregar al carrito");
    }
  }

  if (loading) return <div style={{padding:24}}>Cargando…</div>;
  if (!prod) return <div style={{padding:24}}>{msg || "Producto no encontrado"}</div>;

  return (
    <div style={{ padding: 24 }}>
      <p><Link to="/">← Volver</Link></p>
      <img
        src={imageForProduct(prod)}
        alt={`Senda Sud - ${prod.title}`}
        style={{ width:"100%", maxWidth:560, height:320, objectFit:"cover", borderRadius:12, border:"1px solid #eee" }}
      />
      <h2 style={{ marginTop:12 }}>{prod.title}</h2>
      <p style={{ fontSize: 18 }}>Precio: ${prod.price}</p>
      <button onClick={addToCart}>Agregar al carrito</button>
      {msg && <p style={{ color: "seagreen" }}>{msg}</p>}
    </div>
  );
}

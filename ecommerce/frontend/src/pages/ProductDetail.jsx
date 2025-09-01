import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { getProduct } from "../services/products";
import { getCart, addItem } from "../services/cart";
import { imageForProduct } from "../assets/productImages";
import { metaForProduct } from "../assets/productMeta";

export default function ProductDetail() {
  const { id } = useParams();
  const [prod, setProd] = useState(null);
  const [loading, setLoading] = useState(true);
  const [msg, setMsg] = useState("");
  const [inCart, setInCart] = useState(false);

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

  useEffect(() => {
    (async () => {
      if (!prod) return;
      try {
        const cart = await getCart();
        const exists = (cart.items || []).some(it => it.product_id === prod.id);
        setInCart(exists);
      } catch {}
    })();
  }, [prod]);

  async function addToCart() {
    try {
      await addItem(prod.id, 1);
      setMsg("Producto agregado al carrito");
      setInCart(true);
    } catch {
      setMsg("Debes iniciar sesión para agregar al carrito");
    }
  }

  if (loading) return <div style={{padding:24}}>Cargando…</div>;
  if (!prod) return <div style={{padding:24}}>{msg || "Producto no encontrado"}</div>;

  const meta = metaForProduct(prod);

  return (
    <div style={{ padding: 24 }}>
      <p><Link to="/">← Volver</Link></p>
      <img
        src={imageForProduct(prod)}
        alt={`Senda Sud - ${prod.title}`}
        style={{ width:"100%", maxWidth:560, height:320, objectFit:"cover", borderRadius:12, border:"1px solid #eee" }}
      />
      <h2 style={{ marginTop:12 }}>{prod.title}</h2>
      <p style={{ fontSize: 18, fontWeight: 600, marginTop: 4 }}>Precio: ${prod.price}</p>
      <div style={{ marginTop: 12, lineHeight: 1.5 }}>
        <p style={{ margin: "0 0 8px" }}>{meta.description}</p>
        <p style={{ margin: 0 }}><strong>Uso:</strong> {meta.usage}</p>
      </div>
      <div style={{ marginTop: 12 }}>
        <button onClick={addToCart} disabled={inCart}>
          {inCart ? "Ya en el carrito" : "Agregar al carrito"}
        </button>
      </div>
      {msg && <p style={{ color: "seagreen" }}>{msg}</p>}
    </div>
  );
}

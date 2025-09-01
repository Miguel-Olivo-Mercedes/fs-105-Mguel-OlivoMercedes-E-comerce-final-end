import { useEffect, useState } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import { getProduct } from "../services/products";
import { addItem } from "../services/cart";
import { imageForProduct } from "../assets/productImages";

export default function ProductDetail() {
  const { id } = useParams();
  const nav = useNavigate();
  const [p, setP] = useState(null);
  const [loading, setLoading] = useState(true);
  const [msg, setMsg] = useState("");
  const [err, setErr] = useState("");

  useEffect(() => {
    let alive = true;
    setLoading(true);
    setErr("");
    getProduct(id)
      .then((data) => {
        if (alive) setP(data);
      })
      .catch(() => setErr("No se pudo cargar el producto."))
      .finally(() => alive && setLoading(false));
    return () => (alive = false);
  }, [id]);

  async function handleAdd() {
    setErr(""); setMsg("");
    try {
      await addItem(Number(id), 1);
      setMsg("➕ Producto añadido al carrito.");
    } catch (e) {
      const status = e?.response?.status;
      if (status === 401) {
        nav("/login");
        return;
      }
      setErr(e?.response?.data?.error || "No se pudo añadir al carrito.");
    }
  }

  if (loading) return <div style={{ padding:20 }}>Cargando...</div>;
  if (err) return <div style={{ padding:20, color:"#a00" }}>{err}</div>;
  if (!p) return <div style={{ padding:20 }}>Producto no encontrado.</div>;

  const img = imageForProduct(p.title);

  return (
    <div style={{ maxWidth: 980, margin: "20px auto", padding: "0 16px" }}>
      <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:24 }}>
        <div>
          <img
            src={img}
            alt={p.title}
            style={{ width:"100%", height:360, objectFit:"cover", borderRadius:12 }}
          />
        </div>
        <div>
          <h1 style={{ marginTop:0 }}>{p.title}</h1>
          <div style={{ fontSize:22, fontWeight:700, marginBottom:12 }}>${p.price?.toFixed(2)}</div>

          {p.description && (
            <>
              <h3 style={{ margin:"16px 0 8px" }}>Descripción</h3>
              <p style={{ margin:0, lineHeight:1.5 }}>{p.description}</p>
            </>
          )}

          {p.usage && (
            <>
              <h3 style={{ margin:"16px 0 8px" }}>Uso</h3>
              <p style={{ margin:0, lineHeight:1.5 }}>{p.usage}</p>
            </>
          )}

          {msg && <div style={{ marginTop:12, color:"#0a0" }}>{msg}</div>}
          {err && <div style={{ marginTop:12, color:"#a00" }}>{err}</div>}

          <button
            onClick={handleAdd}
            style={{
              marginTop:16,
              padding:"10px 14px",
              border:"1px solid #222",
              background:"#222",
              color:"#fff",
              borderRadius:8,
              cursor:"pointer"
            }}
          >
            Añadir al carrito
          </button>

          <div style={{ marginTop:16 }}>
            <Link to="/">Volver</Link>
          </div>
        </div>
      </div>
    </div>
  );
}

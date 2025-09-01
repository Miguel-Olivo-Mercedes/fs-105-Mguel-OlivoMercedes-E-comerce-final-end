import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { getProduct } from "../services/products";
import { addItem } from "../services/cart";
import { imageForProduct } from "../assets/productImages";

export default function ProductDetail() {
  const { id } = useParams();
  const [p, setP] = useState(null);
  const [adding, setAdding] = useState(false);
  const [msg, setMsg] = useState("");

  useEffect(() => {
    (async () => {
      const data = await getProduct(id);
      setP(data);
    })();
  }, [id]);

  async function handleAdd() {
    try {
      setAdding(true);
      await addItem(p.id, 1);
      setMsg("Añadido al carrito ✓");
    } catch {
      setMsg("No se pudo añadir. ¿Iniciaste sesión?");
    } finally {
      setAdding(false);
      setTimeout(() => setMsg(""), 1500);
    }
  }

  if (!p) return <div style={{ padding: 24 }}>Cargando…</div>;

  const src = imageForProduct(p.title);

  return (
    <div style={{ padding: 24, maxWidth: 980, margin: "0 auto" }}>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 24 }}>
        <div style={{ background: "#fff", borderRadius: 12, padding: 12, textAlign: "center" }}>
          <img
            src={src}
            alt={p.title}
            style={{ width: "100%", maxWidth: 420, height: 420, objectFit: "cover", borderRadius: 12 }}
          />
        </div>
        <div style={{ background: "#fff", borderRadius: 12, padding: 20 }}>
          <h2 style={{ marginTop: 0 }}>{p.title}</h2>
          <div style={{ fontSize: 20, fontWeight: 600, margin: "8px 0 16px" }}>${p.price.toFixed(2)}</div>

          {p.description && (
            <>
              <h4 style={{ margin: "12px 0 6px" }}>Descripción</h4>
              <p style={{ margin: 0, lineHeight: 1.5 }}>{p.description}</p>
            </>
          )}

          {p.usage && (
            <>
              <h4 style={{ margin: "12px 0 6px" }}>Uso</h4>
              <p style={{ margin: 0, lineHeight: 1.5 }}>{p.usage}</p>
            </>
          )}

          <button
            onClick={handleAdd}
            disabled={adding}
            style={{
              marginTop: 16,
              width: "100%",
              padding: "12px 16px",
              background: "#111",
              color: "#fff",
              border: "none",
              borderRadius: 8,
              cursor: "pointer",
            }}
          >
            {adding ? "Añadiendo…" : "Añadir al carrito"}
          </button>
          {msg && <div style={{ marginTop: 8, color: "#2a7" }}>{msg}</div>}
        </div>
      </div>
    </div>
  );
}

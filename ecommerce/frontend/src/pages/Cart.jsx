import { useEffect, useState } from "react";
import { getCart, updateItem, deleteItem, clearCart } from "../services/cart";

export default function Cart() {
  const [cart, setCart] = useState(null);
  const [err, setErr] = useState("");

  async function refresh() {
    try {
      setErr("");
      const c = await getCart();
      setCart(c);
    } catch (e) {
      const apiMsg = e?.response?.data?.error || e?.response?.data?.message;
      setErr(apiMsg || "No se pudo cargar el carrito.");
    }
  }

  useEffect(() => { refresh(); }, []);

  async function onQtyChange(itemId, qty) {
    const n = Math.max(1, parseInt(qty || 1, 10));
    await updateItem(itemId, n);
    await refresh();
  }

  async function onDelete(itemId) {
    await deleteItem(itemId);
    await refresh();
  }

  async function onClear() {
    await clearCart();
    await refresh();
  }

  if (!cart) return <div style={{padding:20}}>Cargando carrito...</div>;

  return (
    <div style={{ maxWidth: 900, margin: "20px auto", padding: 16, background:"#fff", border:"1px solid #eee", borderRadius:10 }}>
      <h2 style={{marginTop:0}}>Tu carrito</h2>

      {err && <div style={{ background:"#fdecea", border:"1px solid #f5c6cb", color:"#a94442", padding:10, borderRadius:8, marginBottom:12 }}>{err}</div>}

      {cart.items.length === 0 ? (
        <div style={{ padding: 12, color:"#666" }}>Aún no tienes productos en el carrito.</div>
      ) : (
        <>
          <table style={{ width:"100%", borderCollapse:"collapse" }}>
            <thead>
              <tr style={{ textAlign:"left", borderBottom:"1px solid #eee" }}>
                <th style={{ padding:8 }}>Producto</th>
                <th style={{ padding:8, width:90 }}>Precio</th>
                <th style={{ padding:8, width:120 }}>Cantidad</th>
                <th style={{ padding:8, width:110 }}>Subtotal</th>
                <th style={{ padding:8, width:80 }}></th>
              </tr>
            </thead>
            <tbody>
              {cart.items.map(it => (
                <tr key={it.id} style={{ borderBottom:"1px solid #f5f5f5" }}>
                  <td style={{ padding:8 }}>{it.title}</td>
                  <td style={{ padding:8 }}>${it.price?.toFixed?.(2) ?? it.price}</td>
                  <td style={{ padding:8 }}>
                    <input
                      type="number"
                      min={1}
                      value={it.qty}
                      onChange={(e)=>onQtyChange(it.id, e.target.value)}
                      style={{ width:80, padding:6 }}
                    />
                  </td>
                  <td style={{ padding:8 }}>${it.subtotal?.toFixed?.(2) ?? it.subtotal}</td>
                  <td style={{ padding:8 }}>
                    <button onClick={()=>onDelete(it.id)} style={{ padding:"6px 10px" }}>Quitar</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginTop:16 }}>
            <button onClick={onClear} style={{ padding:"8px 12px" }}>Vaciar carrito</button>
            <div style={{ fontSize:18 }}><strong>Total:</strong> ${cart.total?.toFixed?.(2) ?? cart.total}</div>
          </div>

          <div style={{ marginTop:16, textAlign:"right" }}>
            <button disabled style={{ padding:"10px 14px" }} title="Stripe se conecta más adelante">Pagar (pronto)</button>
          </div>
        </>
      )}
    </div>
  );
}

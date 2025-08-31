import { useEffect, useState } from "react";
import { getCart, updateItem, removeItem, clearCart } from "../services/cart";
import { useAuthState } from "../hooks/useAuth";
import { loadStripe } from "@stripe/stripe-js";

export default function Cart() {
  const { user, loading } = useAuthState();
  const [cart, setCart] = useState(null);
  const [msg, setMsg] = useState("");

  useEffect(() => { if (user) refresh(); }, [user]);

  async function refresh() {
    try { setCart(await getCart()); }
    catch { setMsg("No se pudo cargar el carrito"); }
  }

  async function changeQty(item, delta) {
    const next = item.qty + delta;
    if (next < 0) return;
    try {
      const data = await updateItem(item.id, next);
      setCart(data);
    } catch (e) {
      setMsg(e?.response?.data?.error || "Error al actualizar cantidad");
    }
  }

  async function remove(item) {
    try { setCart(await removeItem(item.id)); }
    catch { setMsg("No se pudo eliminar el ítem"); }
  }

  async function emptyCart() {
    try { setCart(await clearCart()); }
    catch { setMsg("No se pudo vaciar el carrito"); }
  }

  async function checkout() {
    try {
      const res = await fetch("/api/checkout/create-session", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${localStorage.getItem("token") || ""}`,
        },
      });
      const data = await res.json();
      if (!data.id) throw new Error("No session id");
      const stripe = await loadStripe(import.meta.env.VITE_STRIPE_PUBLIC_KEY);
      await stripe.redirectToCheckout({ sessionId: data.id });
    } catch (e) {
      setMsg("No se pudo iniciar el checkout");
    }
  }

  if (loading) return <div style={{padding:24}}>...</div>;
  if (!user) return <div style={{padding:24}}>Debes iniciar sesión para ver tu carrito.</div>;
  if (!cart) return <div style={{padding:24}}>Cargando carrito...</div>;

  return (
    <div style={{ padding: 24 }}>
      <h2>Carrito</h2>
      {msg && <p>{msg}</p>}
      {cart.items.length === 0 ? (
        <p>Tu carrito está vacío.</p>
      ) : (
        <>
          <table border="1" cellPadding="8" style={{ borderCollapse: "collapse", width: "100%", maxWidth: 720 }}>
            <thead>
              <tr><th>Producto</th><th>Precio</th><th>Cantidad</th><th>Subtotal</th><th></th></tr>
            </thead>
            <tbody>
              {cart.items.map(it => (
                <tr key={it.id}>
                  <td>{it.title}</td>
                  <td>{it.price} €</td>
                  <td>
                    <button onClick={() => changeQty(it, -1)}>-</button>
                    <span style={{ margin: "0 8px" }}>{it.qty}</span>
                    <button onClick={() => changeQty(it, +1)}>+</button>
                  </td>
                  <td>{it.subtotal.toFixed(2)} €</td>
                  <td><button onClick={() => remove(it)}>Quitar</button></td>
                </tr>
              ))}
            </tbody>
          </table>
          <h3 style={{ marginTop: 12 }}>Total: {cart.total.toFixed(2)} €</h3>
          <button onClick={emptyCart} style={{ marginRight: 8 }}>Vaciar carrito</button>
          <button onClick={checkout}>Proceder al pago</button>
        </>
      )}
    </div>
  );
}

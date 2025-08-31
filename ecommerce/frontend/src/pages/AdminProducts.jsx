import { useEffect, useState } from "react";
import { listProducts, createProduct, updateProduct, deleteProduct } from "../services/products";
import { useAuthState } from "../hooks/useAuth";

export default function AdminProducts() {
  const { user, loading } = useAuthState();
  const [products, setProducts] = useState([]);
  const [form, setForm] = useState({ title: "", price: "" });
  const [editing, setEditing] = useState(null);
  const [msg, setMsg] = useState("");

  useEffect(() => { refresh(); }, []);

  async function refresh() {
    try { setProducts(await listProducts()); }
    catch { setMsg("Error al cargar productos"); }
  }

  async function onSubmit(e) {
    e.preventDefault();
    setMsg("");
    const payload = { title: form.title, price: Number(form.price) };
    try {
      if (editing) {
        await updateProduct(editing, payload);
        setEditing(null);
      } else {
        await createProduct(payload);
      }
      setForm({ title: "", price: "" });
      await refresh();
    } catch (e) {
      setMsg(e?.response?.data?.error || "Error al guardar");
    }
  }

  function onEdit(p) { setEditing(p.id); setForm({ title: p.title, price: p.price }); }

  async function onDelete(id) {
    if (!confirm("¿Eliminar producto?")) return;
    try { await deleteProduct(id); await refresh(); }
    catch { setMsg("Error al eliminar"); }
  }

  if (loading) return <div style={{padding:24}}>...</div>;
  if (!user) return <div style={{padding:24}}>Debes iniciar sesión para administrar productos.</div>;

  return (
    <div style={{ padding: 24 }}>
      <h2>Admin Productos</h2>
      {msg && <p>{msg}</p>}
      <form onSubmit={onSubmit} style={{ display: "grid", gap: 8, maxWidth: 360, marginBottom: 16 }}>
        <input placeholder="Título" value={form.title} onChange={e => setForm({ ...form, title: e.target.value })} />
        <input placeholder="Precio" value={form.price} onChange={e => setForm({ ...form, price: e.target.value })} />
        <button type="submit">{editing ? "Guardar cambios" : "Crear"}</button>
        {editing && <button type="button" onClick={() => { setEditing(null); setForm({ title: "", price: "" }); }}>Cancelar</button>}
      </form>

      <table border="1" cellPadding="8" style={{ borderCollapse: "collapse" }}>
        <thead>
          <tr><th>ID</th><th>Título</th><th>Precio</th><th>Acciones</th></tr>
        </thead>
        <tbody>
          {products.map(p => (
            <tr key={p.id}>
              <td>{p.id}</td>
              <td>{p.title}</td>
              <td>{p.price}</td>
              <td>
                <button onClick={() => onEdit(p)}>Editar</button>
                <button onClick={() => onDelete(p.id)} style={{ marginLeft: 8 }}>Borrar</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

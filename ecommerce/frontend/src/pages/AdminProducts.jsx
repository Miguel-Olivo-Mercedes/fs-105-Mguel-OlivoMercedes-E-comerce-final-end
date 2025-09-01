import { useEffect, useState } from "react";
import { listProducts, createProduct, updateProduct, deleteProduct } from "../services/products";
import { useAuthState } from "../hooks/useAuth";
import { Link, useNavigate } from "react-router-dom";

export default function AdminProducts() {
  const { user } = useAuthState();
  const nav = useNavigate();
  const [products, setProducts] = useState([]);
  const [form, setForm] = useState({ title: "", price: "" });
  const [editing, setEditing] = useState(null);
  const [msg, setMsg] = useState("");
  const [err, setErr] = useState("");

  useEffect(() => {
    (async () => {
      try {
        const data = await listProducts();
        setProducts(data);
      } catch (e) {
        setErr("No se pudo cargar el catálogo");
      }
    })();
  }, []);

  useEffect(() => {
    // si no hay usuario, mandamos a login al interactuar
    if (!user) {
      // no redirigimos inmediatamente para permitir ver la lista pública
      setMsg("Inicia sesión para crear/editar/borrar productos");
    }
  }, [user]);

  function resetForm() {
    setForm({ title: "", price: "" });
    setEditing(null);
  }

  async function onCreate(e) {
    e.preventDefault();
    setErr(""); setMsg("");
    if (!user) return nav("/login");
    const title = (form.title || "").trim();
    const price = Number(form.price);
    if (!title || isNaN(price) || price <= 0) {
      setErr("Título y precio (>0) son requeridos");
      return;
    }
    try {
      const created = await createProduct({ title, price });
      setProducts([created, ...products]);
      resetForm();
      setMsg("Producto creado");
    } catch (e) {
      setErr(e?.response?.data?.error || "No se pudo crear");
    }
  }

  function onEdit(p) {
    setEditing(p);
    setForm({ title: p.title, price: String(p.price) });
    setMsg("");
    setErr("");
  }

  async function onUpdate(e) {
    e.preventDefault();
    setErr(""); setMsg("");
    if (!user) return nav("/login");
    const title = (form.title || "").trim();
    const price = Number(form.price);
    if (!editing) return;
    if (!title || isNaN(price) || price <= 0) {
      setErr("Título y precio (>0) son requeridos");
      return;
    }
    try {
      const updated = await updateProduct(editing.id, { title, price });
      setProducts(products.map(p => p.id === editing.id ? updated : p));
      resetForm();
      setMsg("Producto actualizado");
    } catch (e) {
      setErr(e?.response?.data?.error || "No se pudo actualizar");
    }
  }

  async function onDelete(id) {
    if (!user) return nav("/login");
    const ok = confirm("¿Eliminar este producto?");
    if (!ok) return;
    try {
      await deleteProduct(id);
      setProducts(products.filter(p => p.id !== id));
      setMsg("Producto eliminado");
    } catch (e) {
      setErr(e?.response?.data?.error || "No se pudo eliminar");
    }
  }

  return (
    <div style={{ padding: 24 }}>
      <div style={{display:"flex", gap:12, alignItems:"center"}}>
        <h2 style={{margin:0}}>Administración de productos</h2>
        <Link to="/" style={{marginLeft:"auto"}}>← Volver</Link>
      </div>

      {msg && <p style={{ color: "seagreen" }}>{msg}</p>}
      {err && <p style={{ color: "crimson" }}>{err}</p>}
      {!user && <p style={{ color: "#555" }}>Inicia sesión para administrar productos.</p>}

      <form onSubmit={editing ? onUpdate : onCreate} style={{ border:"1px solid #eee", padding:12, marginTop:12, maxWidth:420 }}>
        <h3 style={{marginTop:0}}>{editing ? "Editar producto" : "Crear producto"}</h3>
        <div>
          <label>Título</label><br />
          <input
            value={form.title}
            onChange={e=>setForm({...form, title:e.target.value})}
            required
            placeholder="Nombre del producto"
          />
        </div>
        <div style={{marginTop:8}}>
          <label>Precio</label><br />
          <input
            type="number"
            step="0.01"
            min="0"
            value={form.price}
            onChange={e=>setForm({...form, price:e.target.value})}
            required
            placeholder="9.99"
          />
        </div>
        <div style={{marginTop:12}}>
          <button type="submit" style={{marginRight:8}}>
            {editing ? "Guardar cambios" : "Crear"}
          </button>
          {editing && <button type="button" onClick={resetForm}>Cancelar</button>}
        </div>
      </form>

      <div style={{ marginTop: 24 }}>
        <h3>Listado</h3>
        {!products.length && <p>No hay productos.</p>}
        {products.map(p => (
          <div key={p.id} style={{ border:"1px solid #eee", padding:12, marginBottom:8, display:"flex", alignItems:"center", gap:12 }}>
            <div style={{flex:1}}>
              <strong>{p.title}</strong>
              <div>${p.price}</div>
            </div>
            <button onClick={() => onEdit(p)}>Editar</button>
            <button onClick={() => onDelete(p.id)} style={{ background:"#fee", border:"1px solid #fbb" }}>Borrar</button>
          </div>
        ))}
      </div>
    </div>
  );
}

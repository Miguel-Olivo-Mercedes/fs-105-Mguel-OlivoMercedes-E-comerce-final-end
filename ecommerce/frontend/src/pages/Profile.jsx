import { useEffect, useState } from "react";
import { getMe, updateMe, deleteMe } from "../services/users";
import { logout } from "../services/auth";

export default function Profile() {
  const [me, setMe] = useState(null);
  const [form, setForm] = useState({ name: "", email: "", password_old: "", password_new: "" });
  const [msg, setMsg] = useState("");

  useEffect(() => {
    (async () => {
      try {
        const u = await getMe();
        setMe(u);
        setForm(f => ({ ...f, name: u.name || "", email: u.email || "" }));
      } catch {
        setMsg("No se pudo cargar el perfil");
      }
    })();
  }, []);

  async function onSave(e) {
    e.preventDefault();
    setMsg("");
    try {
      const payload = { name: form.name, email: form.email };
      if (form.password_new) {
        payload.password_old = form.password_old;
        payload.password_new = form.password_new;
      }
      const u = await updateMe(payload);
      setMe(u);
      setForm(f => ({ ...f, password_old: "", password_new: "" }));
      setMsg("Perfil actualizado");
    } catch (e) {
      setMsg(e?.response?.data?.error || "Error al actualizar");
    }
  }

  async function onDelete() {
    if (!confirm("¿Eliminar tu cuenta? Esta acción es definitiva.")) return;
    try {
      await deleteMe();
      logout();
      window.location.href = "/";
    } catch {
      setMsg("No se pudo eliminar la cuenta");
    }
  }

  if (!me) return <div style={{ padding: 24 }}>Cargando...</div>;

  return (
    <div style={{ padding: 24, maxWidth: 480 }}>
      <h2>Mi perfil</h2>
      {msg && <p>{msg}</p>}
      <form onSubmit={onSave} style={{ display: "grid", gap: 8 }}>
        <label>Nombre</label>
        <input value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} />
        <label>Email</label>
        <input value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} />
        <details>
          <summary>Cambiar contraseña</summary>
          <label>Contraseña actual</label>
          <input type="password" value={form.password_old} onChange={e => setForm({ ...form, password_old: e.target.value })} />
          <label>Nueva contraseña (mín. 8)</label>
          <input type="password" value={form.password_new} onChange={e => setForm({ ...form, password_new: e.target.value })} />
        </details>
        <button type="submit">Guardar</button>
      </form>
      <hr />
      <button onClick={onDelete} style={{ color: "white", background: "crimson", marginTop: 8 }}>
        Eliminar cuenta
      </button>
    </div>
  );
}

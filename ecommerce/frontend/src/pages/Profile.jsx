import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { getMe, updateMe, deleteMe } from "../services/user";

export default function Profile() {
  const nav = useNavigate();
  const [me, setMe] = useState(null);
  const [name, setName] = useState("");
  const [msg, setMsg] = useState("");
  const [err, setErr] = useState("");

  useEffect(() => {
    (async () => {
      try {
        const data = await getMe();
        setMe(data);
        setName(data.name || "");
      } catch {
        nav("/login");
      }
    })();
  }, [nav]);

  async function onSave(e) {
    e.preventDefault();
    setErr(""); setMsg("");
    try {
      const u = await updateMe({ name });
      setMe(u);
      localStorage.setItem("user", JSON.stringify(u));
      setMsg("Perfil actualizado");
    } catch {
      setErr("No se pudo actualizar");
    }
  }

  async function onDelete() {
    const ok = confirm("¿Seguro que deseas eliminar tu cuenta? Esta acción no se puede deshacer.");
    if (!ok) return;
    try {
      await deleteMe();
      localStorage.removeItem("token");
      localStorage.removeItem("user");
      setMsg("Cuenta eliminada");
      nav("/");
      location.reload();
    } catch {
      setErr("No se pudo eliminar la cuenta");
    }
  }

  if (!me) return <div style={{ padding:24 }}>Cargando…</div>;

  return (
    <div style={{ padding: 24, maxWidth: 420 }}>
      <h2>Mi perfil</h2>
      <form onSubmit={onSave} noValidate>
        <div>
          <label>Nombre</label><br />
          <input value={name} onChange={e=>setName(e.target.value)} required />
        </div>
        <div style={{ marginTop: 12 }}>
          <label>Email</label><br />
          <input value={me.email} disabled />
        </div>
        {msg && <p style={{ color: "seagreen" }}>{msg}</p>}
        {err && <p style={{ color: "crimson" }}>{err}</p>}
        <div style={{ marginTop: 16 }}>
          <button type="submit" style={{ marginRight: 8 }}>Guardar</button>
          <button type="button" onClick={onDelete} style={{ background: "#fee", border: "1px solid #fbb" }}>
            Eliminar cuenta
          </button>
        </div>
      </form>
    </div>
  );
}

import { useState } from "react";
import { register } from "../services/auth";

export default function Register() {
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [msg, setMsg] = useState("");

  const onSubmit = async (e) => {
    e.preventDefault();
    setMsg("");
    try {
      await register(form);
      setMsg("Registro exitoso. Ahora puedes iniciar sesión.");
    } catch (e) {
      setMsg(e?.response?.data?.error || "Error en el registro");
    }
  };

  return (
    <div style={{ padding: 24 }}>
      <h2>Registro</h2>
      <form onSubmit={onSubmit} style={{ display: "grid", gap: 8, maxWidth: 360 }}>
        <input placeholder="Nombre" value={form.name}
          onChange={e => setForm({ ...form, name: e.target.value })} />
        <input placeholder="Email" value={form.email}
          onChange={e => setForm({ ...form, email: e.target.value })} />
        <input placeholder="Contraseña" type="password" value={form.password}
          onChange={e => setForm({ ...form, password: e.target.value })} />
        <button type="submit">Crear cuenta</button>
      </form>
      {msg && <p>{msg}</p>}
    </div>
  );
}

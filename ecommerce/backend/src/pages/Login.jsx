import { useState } from "react";
import { useAuthState } from "../hooks/useAuth";

export default function Login() {
  const { login } = useAuthState(); // este hook en esta versión es aislado; para demo funciona
  const [form, setForm] = useState({ email: "", password: "" });
  const [msg, setMsg] = useState("");

  const onSubmit = async (e) => {
    e.preventDefault();
    setMsg("");
    try {
      await login(form.email, form.password);
      setMsg("Inicio de sesión correcto.");
    } catch (e) {
      setMsg(e?.response?.data?.error || "Credenciales inválidas");
    }
  };

  return (
    <div style={{ padding: 24 }}>
      <h2>Login</h2>
      <form onSubmit={onSubmit} style={{ display: "grid", gap: 8, maxWidth: 360 }}>
        <input placeholder="Email" value={form.email}
          onChange={e => setForm({ ...form, email: e.target.value })} />
        <input placeholder="Contraseña" type="password" value={form.password}
          onChange={e => setForm({ ...form, password: e.target.value })} />
        <button type="submit">Entrar</button>
      </form>
      {msg && <p>{msg}</p>}
    </div>
  );
}

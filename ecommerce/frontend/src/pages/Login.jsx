import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { login } from "../services/auth";

export default function Login() {
  const nav = useNavigate();
  const [form, setForm] = useState({ email: "", password: "" });
  const [error, setError] = useState("");

  async function onSubmit(e) {
    e.preventDefault();
    setError("");
    if (!form.email || !form.password) {
      setError("Email y contraseña son requeridos");
      return;
    }
    try {
      const { access_token, user } = await login(form.email, form.password);
      localStorage.setItem("token", access_token);
      localStorage.setItem("user", JSON.stringify(user));
      nav("/");
    } catch (err) {
      setError(err?.response?.data?.errors?.form || "Error al iniciar sesión");
    }
  }

  return (
    <div style={{ padding: 24 }}>
      <h2>Login</h2>
      <form onSubmit={onSubmit} noValidate style={{ maxWidth: 360 }}>
        <div>
          <label>Email</label><br />
          <input
            type="email"
            required
            value={form.email}
            placeholder="tu@correo.com"
            onChange={e=>setForm({...form,email:e.target.value})}
          />
        </div>
        <div>
          <label>Contraseña</label><br />
          <input
            type="password"
            required
            minLength={8}
            value={form.password}
            onChange={e=>setForm({...form,password:e.target.value})}
          />
        </div>
        {error && <p style={{ color: "crimson" }}>{error}</p>}
        <button type="submit">Entrar</button>
      </form>
      <p>¿No tienes cuenta? <Link to="/register">Regístrate</Link></p>
    </div>
  );
}

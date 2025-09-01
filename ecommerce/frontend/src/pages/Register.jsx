import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { register as registerApi } from "../services/auth";

export default function Register() {
  const nav = useNavigate();
  const [form, setForm] = useState({ name:"", email: "", password: "" });
  const [errors, setErrors] = useState({});

  async function onSubmit(e) {
    e.preventDefault();
    setErrors({});
    const errs = {};
    if (!form.email) errs.email = "Email requerido";
    if (!form.password || form.password.length < 8) errs.password = "Mínimo 8 caracteres";
    if (Object.keys(errs).length) { setErrors(errs); return; }

    try {
      const { access_token, user } = await registerApi(form.name, form.email, form.password);
      localStorage.setItem("token", access_token);
      localStorage.setItem("user", JSON.stringify(user));
      nav("/");
    } catch (err) {
      const e = err?.response?.data?.errors || {};
      setErrors(e);
    }
  }

  return (
    <div style={{ padding: 24 }}>
      <h2>Registro</h2>
      <form onSubmit={onSubmit} noValidate style={{ maxWidth: 360 }}>
        <div>
          <label>Nombre</label><br />
          <input
            type="text"
            value={form.name}
            onChange={e=>setForm({...form,name:e.target.value})}
            placeholder="Tu nombre"
          />
        </div>
        <div>
          <label>Email</label><br />
          <input
            type="email"
            required
            value={form.email}
            placeholder="tu@correo.com"
            onChange={e=>setForm({...form,email:e.target.value})}
          />
          {errors.email && <p style={{ color: "crimson" }}>{errors.email}</p>}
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
          {errors.password && <p style={{ color: "crimson" }}>{errors.password}</p>}
        </div>
        <button type="submit">Crear cuenta</button>
      </form>
      <p>¿Ya tienes cuenta? <Link to="/login">Inicia sesión</Link></p>
    </div>
  );
}

import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import auth from "../services/auth";

export default function Register() {
  const nav = useNavigate();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [ok, setOk] = useState("");
  const [err, setErr] = useState("");

  async function onSubmit(e) {
    e.preventDefault();
    setErr(""); setOk("");
    try {
      await auth.register(name.trim(), email.trim(), password);
      setOk("✅ Usuario creado exitosamente. Ahora puedes iniciar sesión.");
      setTimeout(() => nav("/login"), 800);
    } catch (error) {
      const apiMsg = error?.response?.data?.error || error?.response?.data?.message;
      setErr(apiMsg || "❌ No se pudo registrar.");
    }
  }

  return (
    <div style={{ display:"flex", minHeight:"70vh", alignItems:"center", justifyContent:"center" }}>
      <form onSubmit={onSubmit} style={{ width: 380, padding: 20, border: "1px solid #eee", borderRadius: 10, background: "#fff" }}>
        <h2 style={{ marginTop: 0, marginBottom: 12 }}>Registro</h2>

        {ok && <div style={{ background:"#e8f5e9", border:"1px solid #b2dfdb", padding:10, borderRadius:8, marginBottom:12 }}>{ok}</div>}
        {err && <div style={{ background:"#fdecea", border:"1px solid #f5c6cb", padding:10, borderRadius:8, marginBottom:12 }}>{err}</div>}

        <label>Nombre</label>
        <input value={name} onChange={(e)=>setName(e.target.value)} required
               style={{ width:"100%", marginBottom:10, padding:8 }} />

        <label>Email</label>
        <input type="email" value={email} onChange={(e)=>setEmail(e.target.value)} required
               style={{ width:"100%", marginBottom:10, padding:8 }} />

        <label>Contraseña</label>
        <input type="password" value={password} onChange={(e)=>setPassword(e.target.value)} required minLength={8}
               style={{ width:"100%", marginBottom:16, padding:8 }} />

        <button type="submit" style={{ width:"100%", padding:10 }}>Crear cuenta</button>

        <div style={{ marginTop:12, fontSize:14 }}>
          ¿Ya tienes cuenta? <Link to="/login">Inicia sesión</Link>
        </div>
      </form>
    </div>
  );
}

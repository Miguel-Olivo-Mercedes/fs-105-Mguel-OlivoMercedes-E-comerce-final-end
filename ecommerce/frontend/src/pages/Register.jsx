import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { register as registerSvc } from "../services/auth";

export default function Register() {
  const nav = useNavigate();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [err, setErr] = useState("");
  const [loading, setLoading] = useState(false);

  async function onSubmit(e) {
    e.preventDefault();
    setErr(""); setLoading(true);
    try {
      await registerSvc({ name, email, password });
      nav("/login");
    } catch (ex) {
      setErr(ex?.response?.data?.error || ex?.message || "Error al registrarse");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div style={{
      minHeight: "calc(100vh - 80px)",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      padding: 24
    }}>
      <div style={{
        width: "100%", maxWidth: 420,
        background: "rgba(255,255,255,0.03)",
        border: "1px solid #3a3a3a",
        borderRadius: 14,
        padding: 24,
        boxShadow: "0 6px 20px rgba(0,0,0,.25)"
      }}>
        <h2 style={{ marginTop: 0, marginBottom: 16 }}>Registro</h2>
        <form onSubmit={onSubmit}>
          <label style={{ display: "block", marginBottom: 6 }}>Nombre</label>
          <input
            type="text" value={name} onChange={e=>setName(e.target.value)}
            placeholder="Tu nombre" required
            style={{ width:"100%", padding:10, borderRadius:10, border:"1px solid #555", background:"#222", color:"#eee" }}
          />
          <label style={{ display: "block", marginTop: 12, marginBottom: 6 }}>Email</label>
          <input
            type="email" value={email} onChange={e=>setEmail(e.target.value)}
            placeholder="tu@correo.com" required
            style={{ width:"100%", padding:10, borderRadius:10, border:"1px solid #555", background:"#222", color:"#eee" }}
          />
          <label style={{ display: "block", marginTop: 12, marginBottom: 6 }}>Contraseña</label>
          <input
            type="password" value={password} onChange={e=>setPassword(e.target.value)}
            required
            style={{ width:"100%", padding:10, borderRadius:10, border:"1px solid #555", background:"#222", color:"#eee" }}
          />
          {err && <div style={{ marginTop:10, padding:10, borderRadius:8, background:"#3a1b1b", border:"1px solid #7a3a3a" }}>{err}</div>}
          <button
            type="submit" disabled={loading}
            style={{ marginTop:14, width:"100%", padding:"10px 12px", borderRadius:10, border:"1px solid #2d6a5a", background:"#2d6a5a", color:"#fff", cursor:"pointer" }}
          >
            {loading ? "Creando cuenta..." : "Crear cuenta"}
          </button>
        </form>
        <div style={{ marginTop: 12 }}>
          ¿Ya tienes cuenta? <Link to="/login">Inicia sesión</Link>
        </div>
      </div>
    </div>
  );
}

import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import useAuth from "../hooks/useAuth";

export default function Login() {
  const nav = useNavigate();
  const { login, loading, error } = useAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [localErr, setLocalErr] = useState("");

  async function onSubmit(e) {
    e.preventDefault();
    setLocalErr("");
    if (!email || !password) {
      setLocalErr("Email y contraseña son obligatorios");
      return;
    }
    try {
      await login(email, password);
      nav("/");
    } catch {
      // error ya lo pone el hook
    }
  }

  return (
    <div style={{ display:"grid", placeItems:"center", minHeight:"70vh" }}>
      <form onSubmit={onSubmit} style={{ width:520, maxWidth:"90%", background:"#222", padding:24, borderRadius:12, boxShadow:"0 10px 30px rgba(0,0,0,.35)" }}>
        <h1 style={{ marginTop:0 }}>Login</h1>

        <label>Email</label>
        <input
          value={email}
          onChange={(e)=>setEmail(e.target.value)}
          placeholder="tu@correo.com"
          type="email"
          style={{ width:"100%", padding:12, margin:"6px 0 16px", borderRadius:8, border:"1px solid #444", background:"#e8f0ff" }}
        />

        <label>Contraseña</label>
        <input
          value={password}
          onChange={(e)=>setPassword(e.target.value)}
          type="password"
          style={{ width:"100%", padding:12, margin:"6px 0 16px", borderRadius:8, border:"1px solid #444", background:"#e8f0ff" }}
        />

        {(localErr || error) && (
          <div style={{ background:"#4b1c1c", color:"#fff", padding:12, borderRadius:8, marginBottom:12 }}>
            {localErr || error}
          </div>
        )}

        <button
          type="submit"
          disabled={loading}
          style={{ width:"100%", padding:12, borderRadius:10, border:"none", background:"#246b5c", color:"#fff", fontSize:18, cursor:"pointer", opacity:loading?0.6:1 }}
        >
          {loading ? "Entrando..." : "Entrar"}
        </button>

        <div style={{ marginTop:12 }}>
          ¿No tienes cuenta? <Link to="/register">Regístrate</Link>
        </div>
      </form>
    </div>
  );
}

import { Routes, Route, Link, useNavigate } from "react-router-dom";
import NavBar from "./components/NavBar";
import useAuthState from "./hooks/useAuth";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Profile from "./pages/Profile";
import Cart from "./pages/Cart";
import { useEffect } from "react";

function _OldNavBar() {
  const nav = useNavigate();
  const { user, isAuthed, logout } = useAuthState();

  function onLogout() {
    logout();
    nav("/login");
  }

  return (
    <nav style={{
      display:"flex", alignItems:"center", justifyContent:"space-between",
      padding:"10px 16px", background:"#fff", borderBottom:"1px solid #eee",
      position:"sticky", top:0, zIndex:5
    }}>
      <Link to="/" style={{ fontWeight:700, letterSpacing:1, textDecoration:"none", color:"#222" }}>
        SENDA SUDS
      </Link>
      <div style={{ display:"flex", gap:12, alignItems:"center" }}>
        <Link to="/cart">Carrito</Link>
        {isAuthed ? (
          <>
            <span style={{ color:"#555" }}>Hola, {user?.name || "usuario"}</span>
            <Link to="/profile">Perfil</Link>
            <button onClick={onLogout} style={{ padding:"6px 10px" }}>Salir</button>
          </>
        ) : (
          <>
            <Link to="/login">Login</Link>
            <Link to="/register">Registro</Link>
          </>
        )}
      </div>
    </nav>
  );
}

function Home() {
  return (
    <div style={{ padding:24 }}>
      <h2 style={{ marginTop:0 }}>Hola Senda Suds 👋</h2>
      <p>Home mínimo de prueba. Si ves esto, React está montado bien.</p>
    </div>
  );
}

// Wrapper simple para proteger rutas
function RequireAuth({ children }) {
  const { isAuthed } = useAuthState();
  const nav = useNavigate();
  useEffect(() => { if (!isAuthed) nav("/login"); }, [isAuthed, nav]);
  return isAuthed ? children : null;
}

export default function App() {
  return (
    <div style={{ minHeight:"100vh", background:"#f8f8f8" }}>
      <NavBar />
      <div style={{ maxWidth:980, margin:"0 auto", padding:"16px" }}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />

          <Route path="/profile" element={
            <RequireAuth><Profile /></RequireAuth>
          } />
          <Route path="/cart" element={
            <RequireAuth><Cart /></RequireAuth>
          } />

          <Route path="*" element={<div>404</div>} />
        </Routes>
      </div>
    </div>
  );
}

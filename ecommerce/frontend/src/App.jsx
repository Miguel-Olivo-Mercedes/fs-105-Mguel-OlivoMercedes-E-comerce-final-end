import { useEffect, useState } from "react";
import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import api from "./api/axios";
import Register from "./pages/Register";
import Login from "./pages/Login";
import { useAuthState } from "./hooks/useAuth";
import NotFound from "./pages/NotFound";

function Home() {
  const [status, setStatus] = useState("");
  const [products, setProducts] = useState([]);
  useEffect(() => {
    api.get("/auth/health").then(r => setStatus(r.data.status)).catch(() => setStatus("error"));
    api.get("/products").then(r => setProducts(r.data)).catch(() => setProducts([]));
  }, []);
  return (
    <div style={{ padding: 24 }}>
      <h1>E-commerce (dev)</h1>
      <p>Backend health: <b>{status || "..."}</b></p>
      <h2>Productos</h2>
      {products.length === 0 ? <p>No hay productos aún.</p> : (
        <ul>{products.map(p => <li key={p.id}>{p.title} – {p.price} €</li>)}</ul>
      )}
    </div>
  );
}

function Navbar() {
  const { user, loading, logout } = useAuthState();
  return (
    <nav style={{ display: "flex", gap: 12, padding: 12, background: "#eee" }}>
      <Link to="/">Inicio</Link>
      <Link to="/register">Registro</Link>
      <Link to="/login">Login</Link>
      <span style={{ marginLeft: "auto" }}>
        {loading ? "..." : user ? (
          <>
            <b>{user.name || user.email}</b>
            <button style={{ marginLeft: 8 }} onClick={logout}>Salir</button>
          </>
        ) : "Invitado"}
      </span>
    </nav>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route index element={<Home />} />
        <Route path="/register" element={<Register />} />
        <Route path="/login" element={<Login />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </BrowserRouter>
  );
}

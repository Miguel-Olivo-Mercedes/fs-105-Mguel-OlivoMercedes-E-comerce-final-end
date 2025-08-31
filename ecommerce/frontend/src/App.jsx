import { useEffect, useState } from "react";
import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import api from "./api/axios";
import Register from "./pages/Register";
import Login from "./pages/Login";
import { useAuthState } from "./hooks/useAuth";
import NotFound from "./pages/NotFound";
import AdminProducts from "./pages/AdminProducts";
import Profile from "./pages/Profile";
import Cart from "./pages/Cart";
import Success from "./pages/Success";
import { addItem } from "./services/cart";

function Home() {
  const [status, setStatus] = useState("");
  const [products, setProducts] = useState([]);
  const { user } = useAuthState();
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
        <ul>
          {products.map(p => (
            <li key={p.id} style={{ marginBottom: 8 }}>
              {p.title} – {p.price} €
              {" "}
              {user && <button onClick={async () => {
                try { await addItem(p.id, 1); alert("Añadido al carrito"); }
                catch { alert("Error al añadir al carrito"); }
              }}>Añadir</button>}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

function Navbar() {
  const { user, loading, logout } = useAuthState();
  return (
    <nav style={{ display: "flex", gap: 12, padding: 12, background: "#eee" }}>
      <Link to="/">Inicio</Link>
      <Link to="/cart">Carrito</Link>
      <Link to="/register">Registro</Link>
      <Link to="/login">Login</Link>
      <Link to="/admin/products">Admin</Link>
      <Link to="/profile">Perfil</Link>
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
        <Route path="/cart" element={<Cart />} />
        <Route path="/success" element={<Success />} />
        <Route path="/admin/products" element={<AdminProducts />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </BrowserRouter>
  );
}

import { useEffect, useState } from "react";
import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import Login from "./pages/Login";
import Register from "./pages/Register";
import NotFound from "./pages/NotFound";
import AdminProducts from "./pages/AdminProducts";
import Profile from "./pages/Profile";
import Cart from "./pages/Cart";
import Success from "./pages/Success";
import ProductDetail from "./pages/ProductDetail";
import Catalog from "./pages/Catalog";
import { listProducts } from "./services/products";
import { useAuthState } from "./hooks/useAuth";
import { imageForProduct } from "./assets/productImages";

// destacados: coco, cítrico, carbón, menta
const FEATURED_KEYS = ["coco","citrico","carbon","menta"];
const CONTAINER = { maxWidth: 1120, margin: "0 auto", padding: 24 };

const headerStyle = {
  position: "sticky", top: 0, zIndex: 1000,
  background: "linear-gradient(180deg, #1f4d40 0%, #2a6a58 100%)",
  color: "#f8fafc", boxShadow: "0 2px 10px rgba(0,0,0,.15)",
};
const linkBase = { textDecoration: "none", color: "#f8fafc", opacity: .95 };

function pickFeatured(all = [], n = 4) {
  const norm = (s="") => s.normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase();
  const chosen = [], used = new Set();
  for (const key of FEATURED_KEYS) {
    const prod = all.find(p => !used.has(p.id) && norm(p.title).includes(key));
    if (prod) { chosen.push(prod); used.add(prod.id); if (chosen.length >= n) break; }
  }
  for (const p of all) {
    if (chosen.length >= n) break;
    if (!used.has(p.id)) { chosen.push(p); used.add(p.id); }
  }
  return chosen.slice(0, n);
}

function Home() {
  const [featured, setFeatured] = useState([]);
  useEffect(() => { (async () => {
    try { setFeatured(pickFeatured(await listProducts(), 4)); } catch {}
  })(); }, []);

  return (
    <div style={CONTAINER}>
      <h2 style={{margin:0}}>Destacados — Senda Sud</h2>

      {/* 4 columnas fijas, centradas; sin scroll */}
      <div style={{
        display:"grid",
        gridTemplateColumns:"repeat(4, 1fr)",
        gap:20,
        marginTop:12,
        alignItems:"start"
      }}>
        {featured.map((p) => (
          <Link
            key={p.id}
            to={`/products/${p.id}`}
            style={{ textDecoration:"none", color:"inherit", display:"block" }}
          >
            <div style={{
              border: "1px solid #eee",
              borderRadius: 14,
              padding: 14
            }}>
              <img
                src={imageForProduct(p)}
                alt={`Senda Sud - ${p.title}`}
                style={{
                  width:"100%",
                  height: 210,              // altura afinada para que 4 quepan cómodos
                  objectFit:"cover",
                  borderRadius:12,
                  border:"1px solid #f2f2f2"
                }}
              />
              <h3 style={{ margin:"10px 0 0" }}>{p.title}</h3>
            </div>
          </Link>
        ))}
      </div>

      {!featured.length && <p>No hay productos destacados aún.</p>}
    </div>
  );
}

export default function App() {
  const { user } = useAuthState();

  return (
    <BrowserRouter>
      {/* NAVBAR a todo lo ancho */}
      <header style={headerStyle}>
        <div style={{ ...CONTAINER, padding: "12px 24px", display:"flex", alignItems:"center", gap:16 }}>
          <Link to="/" style={{ ...linkBase, fontWeight: 800, letterSpacing: ".5px", fontSize: 20 }}>
            SENDA SUDS
          </Link>
          <nav style={{ marginLeft:"auto", display:"flex", alignItems:"center", gap:16 }}>
            <Link to="/catalog" style={linkBase}>Catálogo</Link>
            <Link to="/cart" style={linkBase}>Carrito</Link>
            <Link to="/admin" style={linkBase}>Admin</Link>
            {user ? (
              <Link to="/profile" style={linkBase}>{user.name || "Perfil"}</Link>
            ) : (
              <>
                <Link to="/login" style={linkBase}>Login</Link>
                <span style={{opacity:.5}}>·</span>
                <Link to="/register" style={linkBase}>Registro</Link>
              </>
            )}
          </nav>
        </div>
      </header>

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/catalog" element={<Catalog />} />
        <Route path="/products/:id" element={<ProductDetail />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/success" element={<Success />} />
        <Route path="/admin" element={<AdminProducts />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </BrowserRouter>
  );
}

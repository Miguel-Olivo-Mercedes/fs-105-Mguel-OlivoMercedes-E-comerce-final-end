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

// estilo contenedor centrado para páginas
const CONTAINER = { maxWidth: 1120, margin: "0 auto", padding: 24 };

function pickFeatured(all = [], n = 4) {
  const norm = (s="") => s.normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase();
  const chosen = [];
  const used = new Set();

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

  useEffect(() => {
    (async () => {
      try {
        const data = await listProducts();
        setFeatured(pickFeatured(data, 4));
      } catch {
        // silencioso
      }
    })();
  }, []);

  return (
    <div style={CONTAINER}>
      <div style={{display:"flex",alignItems:"center",gap:12}}>
        <h2 style={{margin:0}}>Destacados — Senda Sud</h2>
        <Link to="/catalog" style={{marginLeft:"auto"}}>Ver catálogo completo →</Link>
      </div>

      {/* SOLO imagen + título; tarjeta completa clicable */}
      <div style={{
        display:"grid",
        gridTemplateColumns:"repeat(auto-fit,minmax(260px,1fr))",
        gap:20,
        marginTop:12
      }}>
        {featured.map((p) => (
          <Link key={p.id} to={`/products/${p.id}`} style={{ textDecoration:"none", color:"inherit" }}>
            <div style={{
              border: "1px solid #eee",
              borderRadius: 14,
              padding: 14,
              transition:"transform .08s ease",
            }}>
              <img
                src={imageForProduct(p)}
                alt={`Senda Sud - ${p.title}`}
                style={{ width:"100%", height:220, objectFit:"cover", borderRadius:12, border:"1px solid #f2f2f2" }}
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
      {/* NAVBAR */}
      <header style={{ borderBottom: "1px solid #eee", padding: "12px 16px" }}>
        <div style={{ ...CONTAINER, padding: 0, display:"flex", alignItems:"center", gap:16 }}>
          {/* Marca a la izquierda */}
          <Link to="/" style={{
            fontWeight: 800, letterSpacing: "0.5px",
            textDecoration:"none", color:"inherit", fontSize: 20
          }}>
            SENDA SUDS
          </Link>

          {/* Navegación a la derecha */}
          <nav style={{ marginLeft:"auto", display:"flex", alignItems:"center", gap:16 }}>
            <Link to="/catalog">Catálogo</Link>
            <Link to="/cart">Carrito</Link>
            <Link to="/admin">Admin</Link>
            {user ? (
              <Link to="/profile">{user.name || "Perfil"}</Link>
            ) : (
              <>
                <Link to="/login">Login</Link>
                <span>·</span>
                <Link to="/register">Registro</Link>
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

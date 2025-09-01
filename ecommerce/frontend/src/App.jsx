import { useEffect, useState } from "react";
import { BrowserRouter, Routes, Route, Link, useNavigate } from "react-router-dom";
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
import { addItem } from "./services/cart";
import { useAuthState } from "./hooks/useAuth";
import { imageForProduct } from "./assets/productImages";

// Palabras clave para elegir destacados si existen
const FEATURED_KEYS = ["coco", "lavanda", "avena", "menta"];

function pickFeatured(all = [], n = 4) {
  const norm = (s="") => s.normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase();
  const chosen = [];
  const used = new Set();

  // 1) por keywords
  for (const key of FEATURED_KEYS) {
    const prod = all.find(p => !used.has(p.id) && norm(p.title).includes(key));
    if (prod) {
      chosen.push(prod);
      used.add(prod.id);
      if (chosen.length >= n) break;
    }
  }
  // 2) completar con los primeros
  for (const p of all) {
    if (chosen.length >= n) break;
    if (!used.has(p.id)) { chosen.push(p); used.add(p.id); }
  }
  return chosen.slice(0, n);
}

function Home() {
  const nav = useNavigate();
  const [all, setAll] = useState([]);
  const [featured, setFeatured] = useState([]);
  const [msg, setMsg] = useState("");

  useEffect(() => {
    (async () => {
      try {
        const data = await listProducts();
        setAll(data);
        setFeatured(pickFeatured(data, 4));
      } catch {
        setMsg("No se pudo cargar el catálogo");
      }
    })();
  }, []);

  async function add(product_id) {
    try {
      await addItem(product_id, 1);
      setMsg("Producto agregado al carrito");
    } catch {
      setMsg("Inicia sesión para agregar al carrito");
      nav("/login");
    }
  }

  return (
    <div style={{ padding: 24 }}>
      <div style={{display:"flex",alignItems:"center",gap:12}}>
        <h2 style={{margin:0}}>Destacados — Senda Sud</h2>
        <Link to="/catalog" style={{marginLeft:"auto"}}>Ver catálogo completo →</Link>
      </div>
      {msg && <p style={{ color: "seagreen" }}>{msg}</p>}

      <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fit,minmax(220px,1fr))", gap:16 }}>
        {featured.map((p) => (
          <div key={p.id} style={{ border: "1px solid #eee", borderRadius:12, padding:12 }}>
            <Link to={`/products/${p.id}`} style={{ textDecoration:"none", color:"inherit" }}>
              <img
                src={imageForProduct(p)}
                alt={`Senda Sud - ${p.title}`}
                style={{ width:"100%", height:180, objectFit:"cover", borderRadius:10, border:"1px solid #f2f2f2" }}
              />
              <h3 style={{ margin:"8px 0 4px" }}>{p.title}</h3>
            </Link>
            <p style={{ margin:"0 0 8px", fontWeight:600 }}>${p.price}</p>
            <button onClick={() => add(p.id)} style={{ width:"100%" }}>Añadir</button>
          </div>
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
      <header style={{ padding: 16, borderBottom: "1px solid #eee", display: "flex", gap: 12 }}>
        <Link to="/">Inicio</Link>
        <Link to="/catalog">Catálogo</Link>
        <Link to="/cart">Carrito</Link>
        <Link to="/admin">Admin</Link>
        <div style={{ marginLeft: "auto" }}>
          {user ? (
            <Link to="/profile">{user.name || "Perfil"}</Link>
          ) : (
            <>
              <Link to="/login">Login</Link>{" · "}
              <Link to="/register">Registro</Link>
            </>
          )}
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

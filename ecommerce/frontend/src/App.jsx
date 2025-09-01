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

import useAuthState from "./hooks/useAuth";
import auth from "./services/auth";
import { listProducts } from "./services/products";
import { imageForProduct } from "./assets/productImages";
import RequireAuth from "./components/RequireAuth";

function NavBar() {
  const nav = useNavigate();
  const { isAuth } = useAuthState();
  const doLogout = () => { auth.logout(); nav("/login"); };

  return (
    <nav style={{
      position:"sticky", top:0, zIndex:10,
      display:"flex", alignItems:"center", justifyContent:"space-between",
      padding:"14px 18px", background:"#fbfaf7", borderBottom:"1px solid #eee"
    }}>
      <div style={{ display:"flex", alignItems:"center", gap:12 }}>
        <Link to="/" style={{ fontWeight:800, letterSpacing:1, textDecoration:"none", color:"#222" }}>
          SENDA SUDS
        </Link>
      </div>
      <div style={{ display:"flex", alignItems:"center", gap:16 }}>
        <Link to="/catalog">Catálogo</Link>
        <Link to="/cart">Carrito</Link>
        {isAuth ? (
          <>
            <Link to="/profile">Perfil</Link>
            <button onClick={doLogout}>Salir</button>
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
  const [products, setProducts] = useState([]);
  useEffect(() => {
    (async () => {
      try { setProducts(await listProducts()); } catch (e) { console.error(e); }
    })();
  }, []);

  // Escoge 4 destacados por título para estabilidad (ajústalos si quieres)
  const titles = [
    "Jabón cítrico amanecer",
    "Jabón carbón activo",
    "Jabón coco tropical",
    "Jabón bosque fresco",
  ];
  const featured = titles
    .map(t => products.find(p => p.title === t))
    .filter(Boolean)
    .slice(0, 4);

  return (
    <div style={{ maxWidth: 1200, margin: "24px auto 40px", padding: "0 16px" }}>
      {/* 4 columnas fijas */}
      <div style={{
        display:"grid",
        gridTemplateColumns:"repeat(4, 1fr)",
        gap:16,
        justifyItems:"center"
      }}>
        {featured.map((p) => (
          <Link
            key={p.id}
            to={`/products/${p.id}`}
            style={{ textDecoration:"none", color:"inherit", width:"100%" }}
          >
            <div style={{
              background:"#fbfaf7",
              borderRadius:12,
              padding:12,
              display:"flex",
              alignItems:"center",
              justifyContent:"center",
              height: 220,
              border:"none",
            }}>
              <img
                src={imageForProduct(p.title)}
                alt={p.title}
                style={{
                  maxWidth:"100%", maxHeight: "100%",
                  objectFit:"cover", borderRadius:12
                }}
              />
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <NavBar />
      <div style={{ maxWidth: 1200, margin: "0 auto", padding: "0 16px" }}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/catalog" element={<Catalog />} />
          <Route path="/products/:id" element={<ProductDetail />} />
          <Route path="/cart" element={<RequireAuth><Cart /></RequireAuth>} />
          <Route path="/profile" element={<RequireAuth><Profile /></RequireAuth>} />
          <Route path="/admin" element={<RequireAuth><AdminProducts /></RequireAuth>} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/success" element={<Success />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}

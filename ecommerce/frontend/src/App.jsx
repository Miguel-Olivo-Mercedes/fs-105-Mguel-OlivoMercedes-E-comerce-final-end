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
import { listProducts } from "./services/products";
import { addItem } from "./services/cart";
import { useAuthState } from "./hooks/useAuth";
import { imageForProduct } from "./assets/productImages";

function Home() {
  const { user } = useAuthState();
  const nav = useNavigate();
  const [products, setProducts] = useState([]);
  const [msg, setMsg] = useState("");

  useEffect(() => {
    (async () => {
      try {
        const data = await listProducts();
        setProducts(data);
      } catch (e) {
        setMsg("No se pudo cargar el catálogo");
      }
    })();
  }, []);

  async function add(product_id) {
    try {
      await addItem(product_id, 1);
      setMsg("Producto agregado al carrito");
    } catch (e) {
      setMsg("Inicia sesión para agregar al carrito");
      nav("/login");
    }
  }

  return (
    <div style={{ padding: 24 }}>
      <h2 style={{marginTop:0}}>Catálogo — Senda Sud</h2>
      {msg && <p style={{ color: "seagreen" }}>{msg}</p>}

      <div style={{
        display:"grid",
        gridTemplateColumns:"repeat(auto-fit,minmax(220px,1fr))",
        gap:16
      }}>
        {products.map((p) => (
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

      {!products.length && <p>No hay productos todavía.</p>}
    </div>
  );
}

export default function App() {
  const { user } = useAuthState();

  return (
    <BrowserRouter>
      <header style={{ padding: 16, borderBottom: "1px solid #eee", display: "flex", gap: 12 }}>
        <Link to="/">Inicio</Link>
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

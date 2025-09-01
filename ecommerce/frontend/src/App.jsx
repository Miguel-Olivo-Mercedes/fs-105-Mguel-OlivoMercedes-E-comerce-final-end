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
      <h2>Catálogo</h2>
      {msg && <p style={{ color: "seagreen" }}>{msg}</p>}
      {products.map((p) => (
        <div key={p.id} style={{ border: "1px solid #ddd", padding: 12, marginBottom: 8 }}>
          <h3><Link to={`/products/${p.id}`}>{p.title}</Link></h3>
          <p>${p.price}</p>
          <button onClick={() => add(p.id)}>Añadir</button>
        </div>
      ))}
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

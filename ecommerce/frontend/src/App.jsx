import Cart from "./pages/Cart";
import React, { useEffect, useState } from "react";
import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import ProductDetail from "./pages/ProductDetail";
import Catalog from "./pages/Catalog.jsx";
import { listProducts } from "./services/products";
import { imageForProduct } from "./assets/productImages";

// Home: 4 destacados en línea (igual estilo que catálogo)
function Home() {
  const [featured, setFeatured] = useState([]);

  useEffect(() => {
    listProducts()
      .then((prods) => {
        const norm = (s) =>
          (s || "")
            .normalize("NFD")
            .replace(/[\u0300-\u036f]/g, "")
            .toLowerCase();

        // orden deseado
        const wanted = ["carbon", "citrico", "coco", "menta"];
        const picked = wanted
          .map((key) => prods.find((p) => norm(p.title).includes(key)))
          .filter(Boolean);

        setFeatured(picked);
      })
      .catch((e) => {
        console.error("Error listProducts:", e);
      });
  }, []);

  return (
    <div>
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(4, 1fr)",
          gap: 16,
        }}
      >
        {featured.map((p) => (
          <div key={p.id} style={{ padding: 12, borderRadius: 12 }}>
            <Link
              to={`/products/${p.id}`}
              style={{ textDecoration: "none", color: "inherit" }}
            >
              <div
                style={{
                  width: "100%",
                  aspectRatio: "1 / 1",
                  overflow: "hidden",
                  borderRadius: 12,
                  marginBottom: 8,
                }}
              >
                <img
                  src={imageForProduct(p.title)}
                  alt={p.title}
                  onError={(e) => {
                    e.currentTarget.src = "/vite.svg";
                  }}
                  style={{ width: "100%", height: "100%", objectFit: "cover" }}
                />
              </div>
              <div style={{ fontWeight: 600 }}>{p.title}</div>
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <div style={{ maxWidth: 1100, margin: "0 auto", padding: 16 }}>
        <header
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            marginBottom: 16,
          }}
        >
          <Link
            to="/"
            style={{
              fontWeight: 700,
              fontSize: 18,
              textDecoration: "none",
              color: "#111",
            }}
          >
            SENDA SUDS
          </Link>
          <nav style={{ display: "flex", gap: 12 }}>
            <Link to="/catalog">Catálogo</Link>
          </nav>
        </header>

        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/catalog" element={<Catalog />} />
          <Route path="/products/:id" element={<ProductDetail />} />
      <Route path="/cart" element={<Cart />} />
</Routes>
      </div>
    </BrowserRouter>
  );
}

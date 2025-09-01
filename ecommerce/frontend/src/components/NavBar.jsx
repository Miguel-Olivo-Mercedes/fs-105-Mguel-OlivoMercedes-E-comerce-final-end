import { Link, useNavigate } from "react-router-dom";
import useAuthState from "../hooks/useAuth";

export default function NavBar() {
  const nav = useNavigate();
  const { user, isAuthed, logout } = useAuthState();

  return (
    <header style={{ background:"#fff", borderBottom:"1px solid #eee" }}>
      <nav
        style={{
          display:"flex",
          alignItems:"center",
          justifyContent:"space-between",
          gap:12,
          padding:"10px 16px",
          maxWidth:1200,
          margin:"0 auto"
        }}
      >
        {/* Izquierda: marca */}
        <div style={{ minWidth:160 }}>
          <Link to="/" style={{ fontWeight:700, textDecoration:"none", color:"#111", letterSpacing:1 }}>
            SENDA SUDS
          </Link>
        </div>

        {/* Centro: saludo */}
        <div style={{ flex:1, textAlign:"center", fontWeight:600 }}>
          {isAuthed ? `Hola, ${user?.name || "usuario"}` : ""}
        </div>

        {/* Derecha: navegación */}
        <div style={{ display:"flex", alignItems:"center", gap:14, minWidth:160, justifyContent:"flex-end" }}>
          <Link to="/catalog" style={{ textDecoration:"none" }}>Catálogo</Link>

          {isAuthed ? (
            <>
              <Link to="/cart" style={{ textDecoration:"none" }}>Carrito</Link>

              {/* Dropdown Perfil */}
              <details style={{ position:"relative" }}>
                <summary
                  style={{
                    listStyle:"none",
                    cursor:"pointer",
                    userSelect:"none"
                  }}
                >
                  Perfil ▾
                </summary>
                <div
                  style={{
                    position:"absolute",
                    right:0,
                    top:"calc(100% + 6px)",
                    background:"#fff",
                    border:"1px solid #eee",
                    borderRadius:8,
                    boxShadow:"0 8px 24px rgba(0,0,0,0.08)",
                    minWidth:180,
                    padding:6,
                    zIndex:1000
                  }}
                >
                  <Link
                    to="/profile"
                    style={{ display:"block", padding:"8px 10px", textDecoration:"none", color:"#333", borderRadius:6 }}
                  >
                    Ver perfil
                  </Link>
                  <button
                    onClick={() => { logout(); nav("/"); }}
                    style={{
                      width:"100%",
                      textAlign:"left",
                      padding:"8px 10px",
                      background:"transparent",
                      border:"none",
                      borderRadius:6,
                      cursor:"pointer"
                    }}
                  >
                    Salir
                  </button>
                </div>
              </details>
            </>
          ) : (
            <>
              <Link to="/login" style={{ textDecoration:"none" }}>Login</Link>
              <Link to="/register" style={{ textDecoration:"none" }}>Registro</Link>
            </>
          )}
        </div>
      </nav>
    </header>
  );
}

import { useEffect, useState } from "react";

export default function Home() {
  const [status, setStatus] = useState("…");
  useEffect(() => {
    fetch("/api/auth/health").then(r => r.json()).then(d => {
      setStatus(d?.status || "desconocido");
    }).catch(() => setStatus("error"));
  }, []);
  return (
    <div style={{ padding: 24 }}>
      <h2>Inicio</h2>
      <p>Backend: {status}</p>
    </div>
  );
}

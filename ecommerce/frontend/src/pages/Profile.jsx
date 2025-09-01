export default function Profile() {
  const user = JSON.parse(localStorage.getItem("user") || "null");
  return (
    <div style={{ padding: 24 }}>
      <h2>Mi perfil</h2>
      {user ? (
        <div>
          <p><b>Nombre:</b> {user.name}</p>
          <p><b>Email:</b> {user.email}</p>
        </div>
      ) : (
        <p>No hay usuario en sesión.</p>
      )}
    </div>
  );
}

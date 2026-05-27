import { Link } from "react-router-dom";

function Inicio() {
  return (
    <div style={{ padding: "60px 20px", textAlign: "center" }}>
      <h1>Bienvenidos a nuestra tienda</h1>
      <p style={{ fontSize: "18px", margin: "20px 0" }}>
        Encontrá los mejores productos al mejor precio.
      </p>
      <Link
        to="/productos"
        style={{
          display: "inline-block",
          marginTop: "20px",
          padding: "12px 24px",
          backgroundColor: "#0070f3",
          color: "white",
          borderRadius: "8px",
          textDecoration: "none",
          fontSize: "16px",
        }}
      >
        Ver productos
      </Link>
    </div>
  );
}

export default Inicio;
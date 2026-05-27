import { FormularioContainer } from "../../componentes/FormularioProducto/FormularioContainer";

function Contacto() {
  return (
    <div style={{ padding: "40px 20px", textAlign: "center" }}>
      <h2>Contacto</h2>
      <p style={{ marginBottom: "30px", color: "#555" }}>
        Completá el formulario y nos ponemos en contacto con vos.
      </p>
      <FormularioContainer />
    </div>
  );
}

export default Contacto;
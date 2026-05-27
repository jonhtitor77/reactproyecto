import "./App.css";
import { Routes, Route } from "react-router-dom";
import { Layout } from "./componentes/Layout/Layout.jsx";
import { ItemListContainer } from "./componentes/Productos/ItemListContainer/ItemListContainer.jsx";
import ProductoDetalle from "./componentes/Productos/Detalle/ProductoDetalle.jsx";
import Inicio from "./paginas/Inicio/Inicio.jsx";
import Carrito from "./paginas/Carrito/Carrito.jsx";
import Contacto from "./paginas/Contacto/Contacto.jsx";

function App() {
  return (
    <Layout>
      <Routes>
        <Route path="/" element={<Inicio />} />
        <Route path="/productos" element={<ItemListContainer NuestrosProductos="Nuestros Productos" />} />
        <Route path="/producto/:id" element={<ProductoDetalle />} />
        <Route path="/carrito" element={<Carrito />} />
        <Route path="/contacto" element={<Contacto />} />
      </Routes>
    </Layout>
  );
}

export default App;
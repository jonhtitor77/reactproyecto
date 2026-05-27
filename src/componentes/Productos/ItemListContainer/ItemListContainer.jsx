import { useState, useEffect } from "react";
import { ItemList } from "../ItemList/ItemList";
import { FormularioContainer } from "../../FormularioProducto/FormularioContainer"; 

export function ItemListContainer({ NuestrosProductos }) {
    const [productos, setProductos] = useState([]);

    useEffect(() => {
        fetch('/data/productos.json')
            .then(res => res.json())
            .then(data => setProductos(data))
            .catch(err => console.error("Error cargando productos:", err));
    }, []);

    return (
        <div style={{ padding: "20px", textAlign: "center" }}>
            <h2>{NuestrosProductos}</h2>
            <ItemList productos={productos} />
            
           <hr style={{ margin: "40px 0", border: "0", borderTop: "1px solid #ccc" }} />
<h2>Cargar Nuevo Producto</h2>
<FormularioContainer />
        </div> 
    );
}
import { Item } from "../Item/Item";

export function ItemList({ productos }){
    return(
        <div style= {{display: "flex", gap: "20px", flexWrap:"wrap", justifyContent: "center"}}>
            {productos.map((producto) => (
                <Item
                    key={producto.id}
                    id={producto.id}
                    imagen={producto.imagen}
                    nombre={producto.nombre}
                    precio={producto.precio}
                />
            ))}
        </div>
    );
}
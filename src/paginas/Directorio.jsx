import { useState, useEffect } from "react";
import TarjetaContacto from "../componentes/Tarjetacontacto/TarjetaContacto";
function Directorio() {
    const [usuarios, setUsuarios] = useState([]);
    const [cargando, setCargando] = useState(true);
    const [error, setError] = useState(null);
    useEffect(() => {
        fetch('/data/nosotros.json')
            .then((res) => {
                if (!res.ok) {
                    throw new Error('Error al cargar los datos');
                }
                return res.json();
            })
            .then((datos) => setUsuarios(datos))
            .catch((error) => setError(error.message))
            .finally(() => setCargando(false));
    }, []);

    if (cargando) {
        return <p>Cargando equipo...</p>;
    }
    if (error) return <p>Error: {error}</p>;
    return (
        <div style={{display: "flex", flexWrap:"wrap", gap: "16px", justifyContent: "center", padding: "20px" }}>
            {usuarios.map((yoyluly) => (
                <TarjetaContacto
                    key={yoyluly.id}
                    nombre={yoyluly.nombre}
                    email={yoyluly.email}
                    puesto={yoyluly.puesto}
                    celular={"cel:" + yoyluly.celular}
                    foto={yoyluly.foto}
                />
            ))}

        </div>
    );
}
export default Directorio;
import { useState } from "react";
import { FormularioProducto } from "./FormularioProducto";

export function FormularioContainer () {
const [datosForm, setDatosForm] = useState({
    nombre: '',
    precio: '',
    stock: ''
});
const [imagenfile, setImagenfile] = useState(null);
const [loading, setLoading] = useState(false);
const manejarCambio = (e) => {
    setDatosForm({
        ...datosForm,
        [e.target.name]: e.target.value
    });
};
const manejarCambioImagen = (e) => {
    setImagenfile(e.target.files[0]);
};
const manejarEnvio = (e) => {
    e.preventDefault();
    setLoading(true);
try {

}
catch (error) {
    console.log(error);
}
finally {
    setLoading(false);
}
};
return <FormularioProducto
    datosForm={datosForm}
    manejarCambio={manejarCambio}
    manejarCambioImagen={manejarCambioImagen}
    manejarEnvio={manejarEnvio}
    loading={loading}
/>

}
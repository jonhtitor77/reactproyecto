export function FormularioProducto ({ datosForm, manejarCambio, manejarEnvio, manejarCambioImagen, loading }) {
    return <form onSubmit={manejarEnvio}>
    <input type="file" onChange={manejarCambioImagen} />
    <button type="submit" disabled={loading}>{loading ? 'Subiendo...' : 'Guardar'}</button>
</form>
}
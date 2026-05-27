import { useState, useEffect } from 'react'
import { useParams, Link } from 'react-router-dom'

function ProductoDetalle() {
  const { id } = useParams()
  const [producto, setProducto] = useState(null)

  useEffect(() => {
    fetch('/data/productos.json')
      .then(res => res.json())
      .then(data => {
        const encontrado = data.find(p => p.id === parseInt(id))
        setProducto(encontrado || null)
      })
      .catch(err => console.error(err))
  }, [id])

  if (!producto) return <h2 style={{ padding: '40px' }}>Cargando...</h2>

  return (
    <div style={{ padding: '40px', maxWidth: '600px', margin: '0 auto' }}>
      <Link to="/productos">← Volver</Link>

      <img src={producto.imagen} alt={producto.nombre} style={{ width: '100%', maxWidth: '400px', marginTop: '20px' }} />
      <h2>{producto.nombre}</h2>
      <h3>${producto.precio}</h3>
      <p>Stock disponible: {producto.stock}</p>

      <hr style={{ margin: '24px 0' }} />

      <h4>Detalles del producto</h4>
      <p>{producto.detalle.descripcion}</p>

      <table style={{ width: '100%', borderCollapse: 'collapse', marginTop: '16px' }}>
        <tbody>
          <tr>
            <td style={tdStyle}><strong>Tipo de tela</strong></td>
            <td style={tdStyle}>{producto.detalle.tipoTela}</td>
          </tr>
          <tr>
            <td style={tdStyle}><strong>Confección</strong></td>
            <td style={tdStyle}>{producto.detalle.confeccion}</td>
          </tr>
          <tr>
            <td style={tdStyle}><strong>Talles disponibles</strong></td>
            <td style={tdStyle}>{producto.detalle.talles.join(' / ')}</td>
          </tr>
        </tbody>
      </table>
    </div>
  )
}

const tdStyle = {
  padding: '10px',
  border: '1px solid #ddd',
}

export default ProductoDetalle
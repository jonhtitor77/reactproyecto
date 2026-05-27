import styles from './Item.module.css';
import { useState } from 'react';
import { Link } from 'react-router-dom';

export function Item({ id, imagen, nombre, precio }) {
    const [cantidad, setCantidad] = useState(0);
    const [esFavorito, setEsFavorito] = useState(false);

    const marcarComoFavorito = () => setEsFavorito(!esFavorito);

    const agregarAlCarrito = () => {
        setCantidad(cantidad + 1);
        console.log(`Agregado al carrito. Cantidad: ${cantidad + 1}`);
    };

    return (
        <div className={styles.Tarjeta}>
            <img src={imagen} alt={nombre} className={styles.imagen} />
            <h3 className={styles.nombre}>{nombre}</h3>
            <p className={styles.precio}>${precio}</p>
            
            <div style={{ display: 'flex', gap: '10px', justifyContent: 'center', alignItems: 'center' }}>
                <button onClick={agregarAlCarrito}>Agregar al carrito</button>
                <Link to={`/producto/${id}`} style={{ textDecoration: 'none', color: '#0070f3' }}>Ver detalle</Link>
                <span onClick={marcarComoFavorito} style={{ fontSize: '24px', cursor: 'pointer' }}>
                    {esFavorito ? '⭐' : '☆'}
                </span>
            </div>
        </div>
    );
}
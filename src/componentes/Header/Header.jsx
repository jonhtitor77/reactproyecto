import {Link} from 'react-router-dom';
import styles from './Header.module.css';
function Header() {
return (
    <header className={styles.header}>
        <h1 className={styles.Titulo}>Clase 3</h1>
        <nav className={styles.nav}>
            <Link to="/">Inicio</Link>
            <Link to="/productos">Productos</Link>
            <Link to="/contacto">Contacto</Link>
            <Link to="/carrito">Carrito</Link>
        </nav>
    </header>
)}
export default Header;
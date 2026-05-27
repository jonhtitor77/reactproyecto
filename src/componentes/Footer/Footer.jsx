import styles from './Footer.module.css';
import Directorio from '../../paginas/Directorio';
function Footer() {
    return (
        <footer className={styles.footer}>
            <section>
                <h2>Nuestro Equipo</h2>
                <Directorio />
                </section>
        </footer>
    )
}
export default Footer;
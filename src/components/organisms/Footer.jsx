import { Link } from 'react-router-dom';

export const Footer = () => {
    return (
        <footer className="footer-audiomax">
            <nav aria-label="Información de la tienda" className="footer-enlaces">
                <Link to="/nosotros">Nosotros</Link>
                <Link to="/contacto">Contacto</Link>
                <Link to="/ubicacion">Ubicación</Link>
                <Link to="/blog">Blog</Link>
            </nav>
            <p className="footer-texto">
                © 2026 <span className="texto-naranja">AudioMax</span> Todos los derechos reservados.
            </p>
        </footer>
    );
};

export default Footer;

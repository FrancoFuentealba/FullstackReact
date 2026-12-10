import { Link } from 'react-router-dom';
import { Container } from 'react-bootstrap';
import PlantillaPublica from '../components/templates/PlantillaPublica';
import { ENTRADAS_BLOG } from '../data/blog';
import { useTituloPagina } from '../hooks/useTituloPagina';

function PaginaBlog() {
    useTituloPagina('Blog');

    return (
        <PlantillaPublica>
            <Container className="info-contenedor">
                <h2 className="mis-pedidos-titulo">Blog</h2>
                {ENTRADAS_BLOG.map((entrada) => (
                    <article key={entrada.slug} className="blog-entrada">
                        <h3><Link to={`/blog/${entrada.slug}`}>{entrada.titulo}</Link></h3>
                        <small>{new Date(`${entrada.fecha}T12:00:00`).toLocaleDateString('es-CL', { dateStyle: 'long' })}</small>
                        <p>{entrada.resumen}</p>
                        <Link to={`/blog/${entrada.slug}`}>Leer más</Link>
                    </article>
                ))}
            </Container>
        </PlantillaPublica>
    );
}

export default PaginaBlog;

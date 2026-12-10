import { Link, useParams } from 'react-router-dom';
import { Container } from 'react-bootstrap';
import PlantillaPublica from '../components/templates/PlantillaPublica';
import { buscarEntrada } from '../data/blog';
import { useTituloPagina } from '../hooks/useTituloPagina';

function PaginaBlogDetalle() {
    const { slug } = useParams();
    const entrada = buscarEntrada(slug);
    useTituloPagina(entrada ? entrada.titulo : 'Entrada no encontrada');

    return (
        <PlantillaPublica>
            <Container className="info-contenedor">
                {entrada ? (
                    <article>
                        <h2 className="mis-pedidos-titulo">{entrada.titulo}</h2>
                        <small>{new Date(`${entrada.fecha}T12:00:00`).toLocaleDateString('es-CL', { dateStyle: 'long' })}</small>
                        {entrada.parrafos.map((texto) => <p key={texto}>{texto}</p>)}
                    </article>
                ) : (
                    <>
                        <h2 className="mis-pedidos-titulo">Entrada no encontrada</h2>
                        <p>La entrada que buscas no existe.</p>
                    </>
                )}
                <Link to="/blog" className="btn-volver-audiomax">← Volver al blog</Link>
            </Container>
        </PlantillaPublica>
    );
}

export default PaginaBlogDetalle;

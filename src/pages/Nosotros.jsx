import { Link } from 'react-router-dom';
import { Container } from 'react-bootstrap';
import PlantillaPublica from '../components/templates/PlantillaPublica';
import { TIENDA } from '../data/tienda';
import { useTituloPagina } from '../hooks/useTituloPagina';

function PaginaNosotros() {
    useTituloPagina('Nosotros');

    return (
        <PlantillaPublica>
            <Container className="info-contenedor">
                <h2 className="mis-pedidos-titulo">Nosotros</h2>

                <p>
                    AudioMax es una tienda de instrumentos y equipos de audio con sede en Viña del Mar. Reunimos guitarras,
                    bajos, baterías, teclados, amplificadores, pedales y accesorios para quienes empiezan y para quienes
                    ya tocan en vivo o graban en casa.
                </p>

                <h3 className="admin-titulo-seccion">Qué hacemos</h3>
                <ul>
                    <li>Catálogo con precio y stock actualizados al momento.</li>
                    <li>Compra en línea con retiro en la tienda o despacho a domicilio, y seguimiento de cada pedido.</li>
                    <li>Asesoría para elegir equipo; en el <Link to="/blog">blog</Link> compartimos guías y consejos.</li>
                </ul>

                <h3 className="admin-titulo-seccion">Dónde estamos</h3>
                <p>
                    {TIENDA.direccion}. {TIENDA.horario}. Puedes ver el mapa en <Link to="/ubicacion">Ubicación</Link> o
                    escribirnos desde <Link to="/contacto">Contacto</Link>.
                </p>
            </Container>
        </PlantillaPublica>
    );
}

export default PaginaNosotros;

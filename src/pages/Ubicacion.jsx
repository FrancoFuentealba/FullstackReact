import { Container } from 'react-bootstrap';
import PlantillaPublica from '../components/templates/PlantillaPublica';
import MapaTienda from '../components/organisms/MapaTienda';
import { useTituloPagina } from '../hooks/useTituloPagina';

function PaginaUbicacion() {
    useTituloPagina('Ubicación');

    return (
        <PlantillaPublica>
            <Container className="info-contenedor">
                <h2 className="mis-pedidos-titulo">Dónde encontrarnos</h2>
                <MapaTienda />
            </Container>
        </PlantillaPublica>
    );
}

export default PaginaUbicacion;

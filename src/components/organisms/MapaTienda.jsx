import { TIENDA, urlMapaIncrustado, urlMapaGrande, urlComoLlegar } from '../../data/tienda';

// Mapa interactivo de OpenStreetMap (se puede mover y acercar) con indicaciones para llegar.
function MapaTienda() {
    return (
        <section className="mapa-tienda" aria-labelledby="titulo-mapa">
            <h3 id="titulo-mapa" className="admin-titulo-seccion">{TIENDA.nombre}</h3>
            <p>{TIENDA.direccion}</p>
            <p>{TIENDA.horario}</p>

            <iframe
                title="Mapa de la tienda en Viña del Mar"
                className="mapa-tienda-marco"
                src={urlMapaIncrustado()}
                loading="lazy"
            />

            <p className="mapa-tienda-enlaces">
                <a href={urlMapaGrande()} target="_blank" rel="noopener noreferrer">Ver mapa más grande</a>
                {' · '}
                <a href={urlComoLlegar()} target="_blank" rel="noopener noreferrer">Cómo llegar</a>
            </p>
            <p>
                Para retirar tu pedido, lleva tu comprobante (lo encuentras en «Mis pedidos») y un documento de identidad.
            </p>
        </section>
    );
}

export default MapaTienda;

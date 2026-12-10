import { useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Alert } from 'react-bootstrap';
import PlantillaAdmin from '../components/templates/PlantillaAdmin';
import TablaPedidos from '../components/organisms/TablaPedidos';
import { usePedidos } from '../context/PedidosContext';
import { useTituloPagina } from '../hooks/useTituloPagina';
import { ETIQUETAS_ESTADO, filtrarPedidosPorCliente } from '../utils/pedidos';

function PaginaAdminPedidos() {
    useTituloPagina('Admin · Pedidos');

    const {
        pedidos,
        cambiarEstado,
        cargandoMisPedidos,
        errorMisPedidos,
    } = usePedidos();

    const [aviso, setAviso] = useState(null);
    // El filtro por cliente se puede abrir desde Usuarios: /admin/pedidos?usuario=correo
    const [parametros, setParametros] = useSearchParams();
    const filtro = parametros.get('usuario') ?? '';
    const ordenados = [...filtrarPedidosPorCliente(pedidos, filtro)].sort(
        (a, b) => new Date(b.fecha).getTime() - new Date(a.fecha).getTime(),
    );

    async function alCambiarEstado(id, estado, codigoSeguimiento) {
        const resultado = await cambiarEstado(id, estado, codigoSeguimiento);

        setAviso(resultado.ok
            ? {
                tipo: 'success',
                texto: `El pedido ${id} ahora está "${ETIQUETAS_ESTADO[estado]}".`,
            }
            : {
                tipo: 'danger',
                texto: resultado.error || `No se pudo actualizar el pedido ${id}.`,
            });
    }

    return (
        <PlantillaAdmin>
            <h2 className="admin-titulo-seccion">Pedidos</h2>

            {aviso && <Alert variant={aviso.tipo}>{aviso.texto}</Alert>}
            {errorMisPedidos && <Alert variant="danger">{errorMisPedidos}</Alert>}

            <div className="reporte-filtros">
                <div>
                    <label htmlFor="filtro-cliente" className="form-label">Filtrar por cliente (nombre o correo)</label>
                    <input
                        id="filtro-cliente" type="search" className="form-control form-control-sm"
                        value={filtro}
                        onChange={(e) => setParametros(e.target.value ? { usuario: e.target.value } : {}, { replace: true })}
                    />
                </div>
            </div>
            {filtro && <p role="status">{ordenados.length} pedido(s) de «{filtro}».</p>}

            {cargandoMisPedidos
                ? <p role="status">Cargando pedidos…</p>
                : <TablaPedidos pedidos={ordenados} onCambiarEstado={alCambiarEstado} />}
        </PlantillaAdmin>
    );
}

export default PaginaAdminPedidos;

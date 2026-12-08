import { useCallback, useEffect, useState } from 'react';
import { Alert, Table } from 'react-bootstrap';
import PlantillaAdmin from '../components/templates/PlantillaAdmin';
import Boton from '../components/atoms/Boton';
import Precio from '../components/atoms/Precio';
import { obtenerReporteVentasDesdeAPI } from '../services/reporteService';
import { obtenerToken } from '../services/authService';
import { useTituloPagina } from '../hooks/useTituloPagina';
import { periodoPorDefecto, validarPeriodo } from '../utils/reportes';
import { ETIQUETAS_ESTADO } from '../utils/pedidos';

// Reporte de ventas por período (solo administrador). GET /api/v1/reportes/ventas
function PaginaAdminReportes() {
    useTituloPagina('Admin · Reportes');

    const [periodo, setPeriodo] = useState(periodoPorDefecto);
    const [reporte, setReporte] = useState(null);
    const [error, setError] = useState(null);
    const [cargando, setCargando] = useState(false);

    const consultar = useCallback(async (rango) => {
        const problema = validarPeriodo(rango);
        if (problema) {
            setError(problema);
            return;
        }

        setCargando(true);
        setError(null);
        try {
            setReporte(await obtenerReporteVentasDesdeAPI(rango, obtenerToken()));
        } catch (fallo) {
            setError(fallo.message);
        } finally {
            setCargando(false);
        }
    }, []);

    // Primera carga con el período por defecto.
    useEffect(() => {
        consultar(periodoPorDefecto());
    }, [consultar]);

    function alEnviar(evento) {
        evento.preventDefault();
        consultar(periodo);
    }

    return (
        <PlantillaAdmin roles={['admin']}>
            <h2 className="admin-titulo-seccion">Reporte de ventas</h2>

            <form className="reporte-filtros" onSubmit={alEnviar} noValidate>
                <div>
                    <label htmlFor="reporte-desde" className="form-label">Desde</label>
                    <input
                        id="reporte-desde" type="date" className="form-control form-control-sm"
                        value={periodo.desde}
                        onChange={(e) => setPeriodo({ ...periodo, desde: e.target.value })}
                    />
                </div>
                <div>
                    <label htmlFor="reporte-hasta" className="form-label">Hasta</label>
                    <input
                        id="reporte-hasta" type="date" className="form-control form-control-sm"
                        value={periodo.hasta}
                        onChange={(e) => setPeriodo({ ...periodo, hasta: e.target.value })}
                    />
                </div>
                <Boton tipo="submit" texto={cargando ? 'Consultando…' : 'Consultar'} variante="warning" />
            </form>

            {error && <Alert variant="danger" role="alert">{error}</Alert>}

            {reporte && (
                <>
                    <dl className="reporte-resumen" aria-label="Resumen del período">
                        <div><dt>Pedidos</dt><dd>{reporte.resumen.pedidos}</dd></div>
                        <div><dt>Unidades vendidas</dt><dd>{reporte.resumen.unidades}</dd></div>
                        <div><dt>Ventas totales</dt><dd><Precio valor={reporte.resumen.total} /></dd></div>
                        <div><dt>Ticket promedio</dt><dd><Precio valor={reporte.resumen.ticketPromedio} /></dd></div>
                    </dl>

                    <h3 className="admin-titulo-seccion">Ventas por día</h3>
                    <Table responsive striped bordered className="tabla-admin">
                        <thead className="table-dark">
                            <tr><th>Fecha</th><th>Pedidos</th><th>Total</th></tr>
                        </thead>
                        <tbody>
                            {reporte.porDia.map((fila) => (
                                <tr key={fila.fecha}>
                                    <td>{fila.fecha}</td>
                                    <td>{fila.pedidos}</td>
                                    <td><Precio valor={fila.total} /></td>
                                </tr>
                            ))}
                            {reporte.porDia.length === 0 && (
                                <tr><td colSpan={3} className="text-center">No hay ventas en este período.</td></tr>
                            )}
                        </tbody>
                    </Table>

                    <h3 className="admin-titulo-seccion">Pedidos por estado</h3>
                    <Table responsive striped bordered className="tabla-admin">
                        <thead className="table-dark">
                            <tr><th>Estado</th><th>Pedidos</th><th>Total</th></tr>
                        </thead>
                        <tbody>
                            {reporte.porEstado.map((fila) => (
                                <tr key={fila.estado}>
                                    <td>{ETIQUETAS_ESTADO[fila.estado] ?? fila.estado}</td>
                                    <td>{fila.pedidos}</td>
                                    <td><Precio valor={fila.total} /></td>
                                </tr>
                            ))}
                            {reporte.porEstado.length === 0 && (
                                <tr><td colSpan={3} className="text-center">Sin pedidos.</td></tr>
                            )}
                        </tbody>
                    </Table>

                    <h3 className="admin-titulo-seccion">Productos más vendidos</h3>
                    <Table responsive striped bordered className="tabla-admin">
                        <thead className="table-dark">
                            <tr><th>Cod</th><th>Producto</th><th>Unidades</th><th>Total</th></tr>
                        </thead>
                        <tbody>
                            {reporte.topProductos.map((fila) => (
                                <tr key={fila.codigo}>
                                    <td>{fila.codigo}</td>
                                    <td>{fila.nombre}</td>
                                    <td>{fila.unidades}</td>
                                    <td><Precio valor={fila.total} /></td>
                                </tr>
                            ))}
                            {reporte.topProductos.length === 0 && (
                                <tr><td colSpan={4} className="text-center">Sin ventas.</td></tr>
                            )}
                        </tbody>
                    </Table>
                </>
            )}
        </PlantillaAdmin>
    );
}

export default PaginaAdminReportes;

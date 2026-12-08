import { useState } from 'react';
import { Table } from 'react-bootstrap';
import Precio from '../atoms/Precio';
import Selector from '../atoms/Selector';
import Boton from '../atoms/Boton';
import { ESTADOS_PEDIDO, ETIQUETAS_ESTADO, ETIQUETAS_MODALIDAD } from '../../utils/pedidos';

const OPCIONES_ESTADO = ESTADOS_PEDIDO.map((estado) => ({ valor: estado, texto: ETIQUETAS_ESTADO[estado] }));

// Tabla de pedidos para el administrador y el vendedor.
// En los pedidos con despacho se puede indicar el código de seguimiento; la API lo exige al despachar.
function TablaPedidos(props) {
    const pedidos = props.pedidos || [];
    const [codigos, setCodigos] = useState({});

    function codigoDe(pedido) {
        return codigos[pedido.id] ?? pedido.seguimiento ?? '';
    }

    function alCambiar(pedido, evento) {
        if (props.onCambiarEstado) {
            const codigo = codigoDe(pedido).trim();
            if (codigo) props.onCambiarEstado(pedido.id, evento.target.value, codigo);
            else props.onCambiarEstado(pedido.id, evento.target.value);
        }
    }

    function guardarCodigo(pedido) {
        if (props.onCambiarEstado) {
            props.onCambiarEstado(pedido.id, pedido.estado, codigoDe(pedido).trim());
        }
    }

    return (
        <Table responsive striped bordered hover className="tabla-admin">
            <thead className="table-dark">
                <tr>
                    <th>N°</th>
                    <th>Fecha</th>
                    <th>Cliente</th>
                    <th>Productos</th>
                    <th>Total</th>
                    <th>Entrega</th>
                    <th>Estado</th>
                    <th>Detalle</th>
                </tr>
            </thead>
            <tbody>
                {pedidos.map((pedido) => (
                    <tr key={pedido.id}>
                        <td>{pedido.id}</td>
                        <td>{new Date(pedido.fecha).toLocaleDateString('es-CL')}</td>
                        <td>
                            {pedido.cliente.nombre}
                            <br />
                            <small className="text-muted">{pedido.usuario ?? 'sin cuenta'}</small>
                        </td>
                        <td>
                            <ul className="tabla-pedidos-lineas">
                                {pedido.lineas.map((linea) => (
                                    <li key={linea.codigo}>{linea.nombre} × {linea.cantidad}</li>
                                ))}
                            </ul>
                        </td>
                        <td><Precio valor={pedido.total} /></td>
                        <td>
                            <span>{ETIQUETAS_MODALIDAD[pedido.modalidad] ?? ETIQUETAS_MODALIDAD.despacho}</span>
                            {pedido.modalidad === 'retiro' ? null : (
                                <div className="tabla-pedidos-seguimiento">
                                    <label htmlFor={`seguimiento-${pedido.id}`} className="visually-hidden">
                                        Código de seguimiento del pedido {pedido.id}
                                    </label>
                                    <input
                                        id={`seguimiento-${pedido.id}`}
                                        type="text"
                                        maxLength={60}
                                        className="form-control form-control-sm"
                                        placeholder="Código de seguimiento"
                                        value={codigoDe(pedido)}
                                        onChange={(evento) => setCodigos({ ...codigos, [pedido.id]: evento.target.value })}
                                    />
                                    <Boton
                                        texto="Guardar código"
                                        variante="warning"
                                        className="btn-sm mt-1"
                                        onClick={() => guardarCodigo(pedido)}
                                    />
                                </div>
                            )}
                        </td>
                        <td>
                            <label htmlFor={`estado-${pedido.id}`} className="visually-hidden">
                                Estado del pedido {pedido.id}
                            </label>
                            <Selector
                                id={`estado-${pedido.id}`}
                                opciones={OPCIONES_ESTADO}
                                valor={pedido.estado}
                                onChange={(evento) => alCambiar(pedido, evento)}
                            />
                        </td>
                        <td>
                            <a className="btn btn-sm btn-warning" href={`/pedidos/${pedido.id}`}>
                                Ver detalle
                            </a>
                        </td>
                    </tr>
                ))}
                {pedidos.length === 0 && (
                    <tr>
                        <td colSpan={8} className="text-center">Aún no hay pedidos.</td>
                    </tr>
                )}
            </tbody>
        </Table>
    );
}

export default TablaPedidos;

import { Table } from 'react-bootstrap';

// Productos con stock bajo (calculados por la API con datos reales de PostgreSQL).
function StockCritico(props) {
    const productos = props.productos || [];

    return (
        <section className="stock-critico" aria-labelledby="titulo-stock-critico">
            <h3 id="titulo-stock-critico" className="admin-titulo-seccion">
                Stock crítico <small>(menor o igual a {props.umbral} unidades)</small>
            </h3>

            {props.error && <p role="alert" className="text-danger">{props.error}</p>}
            {props.cargando && <p role="status">Calculando stock crítico…</p>}

            {!props.cargando && !props.error && productos.length === 0 && (
                <p>Ningún producto está bajo el umbral.</p>
            )}

            {productos.length > 0 && (
                <Table responsive striped bordered className="tabla-admin">
                    <thead className="table-dark">
                        <tr>
                            <th>Cod</th>
                            <th>Nombre</th>
                            <th>Stock</th>
                            <th>Situación</th>
                        </tr>
                    </thead>
                    <tbody>
                        {productos.map((producto) => (
                            <tr key={producto.codigo}>
                                <td>{producto.codigo}</td>
                                <td>{producto.nombre}</td>
                                <td>{producto.stock}</td>
                                <td>
                                    <span className={producto.stock === 0 ? 'badge bg-danger' : 'badge bg-warning text-dark'}>
                                        {producto.stock === 0 ? 'Agotado' : 'Stock bajo'}
                                    </span>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </Table>
            )}
        </section>
    );
}

export default StockCritico;

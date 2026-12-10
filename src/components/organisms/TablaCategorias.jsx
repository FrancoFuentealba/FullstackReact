import { useState } from 'react';
import { Table } from 'react-bootstrap';
import Boton from '../atoms/Boton';

// Tabla de categorías del administrador: renombrar en la misma fila y eliminar.
function TablaCategorias(props) {
    const categorias = props.categorias || [];
    const [editandoId, setEditandoId] = useState(null);
    const [nombre, setNombre] = useState('');

    function empezar(categoria) {
        setEditandoId(categoria.id);
        setNombre(categoria.nombre);
    }

    function guardar(categoria) {
        if (props.onRenombrar) props.onRenombrar(categoria, nombre.trim());
        setEditandoId(null);
    }

    return (
        <Table responsive striped bordered hover className="tabla-admin">
            <thead className="table-dark">
                <tr>
                    <th>Nombre</th>
                    <th>Productos activos</th>
                    <th>Acciones</th>
                </tr>
            </thead>
            <tbody>
                {categorias.map((categoria) => (
                    <tr key={categoria.id}>
                        <td>
                            {editandoId === categoria.id ? (
                                <>
                                    <label htmlFor={`categoria-${categoria.id}`} className="visually-hidden">
                                        Nuevo nombre de {categoria.nombre}
                                    </label>
                                    <input
                                        id={`categoria-${categoria.id}`}
                                        className="form-control form-control-sm"
                                        maxLength={80}
                                        value={nombre}
                                        onChange={(e) => setNombre(e.target.value)}
                                    />
                                </>
                            ) : categoria.nombre}
                        </td>
                        <td>{categoria.cantidad}</td>
                        <td>
                            {editandoId === categoria.id ? (
                                <>
                                    <Boton texto="Guardar" variante="warning" className="btn-sm me-2" onClick={() => guardar(categoria)} />
                                    <Boton texto="Cancelar" variante="outline-secondary" className="btn-sm" onClick={() => setEditandoId(null)} />
                                </>
                            ) : (
                                <>
                                    <Boton texto="Renombrar" variante="warning" className="btn-sm me-2" onClick={() => empezar(categoria)} />
                                    <Boton texto="Eliminar" variante="danger" className="btn-sm" onClick={() => props.onEliminar && props.onEliminar(categoria)} />
                                </>
                            )}
                        </td>
                    </tr>
                ))}
                {categorias.length === 0 && (
                    <tr><td colSpan={3} className="text-center">Aún no hay categorías.</td></tr>
                )}
            </tbody>
        </Table>
    );
}

export default TablaCategorias;

import { useEffect, useState } from 'react';
import { Alert } from 'react-bootstrap';
import PlantillaAdmin from '../components/templates/PlantillaAdmin';
import TablaCategorias from '../components/organisms/TablaCategorias';
import Boton from '../components/atoms/Boton';
import { useProductos } from '../context/ProductosContext';
import { obtenerToken } from '../services/authService';
import * as categoriaService from '../services/categoriaService';
import { useTituloPagina } from '../hooks/useTituloPagina';

// Gestión de categorías (solo administrador): crear, renombrar y eliminar con /api/v1/categorias.
// Al renombrar, el catálogo se vuelve a cargar porque los productos cambian de categoría.
function PaginaAdminCategorias() {
    useTituloPagina('Admin · Categorías');

    const { recargarDesdeAPI } = useProductos();
    const [categorias, setCategorias] = useState([]);
    const [cargando, setCargando] = useState(true);
    const [aviso, setAviso] = useState(null);
    const [nueva, setNueva] = useState('');
    const [porEliminar, setPorEliminar] = useState(null);

    async function cargar() {
        try {
            setCategorias(await categoriaService.listarCategoriasDesdeAPI());
        } catch (error) {
            setAviso({ tipo: 'danger', texto: error.message });
        } finally {
            setCargando(false);
        }
    }

    useEffect(() => {
        cargar();
    }, []);

    async function crear(evento) {
        evento.preventDefault();
        const nombre = nueva.trim();
        if (!nombre) {
            setAviso({ tipo: 'danger', texto: 'Escribe el nombre de la categoría' });
            return;
        }

        try {
            await categoriaService.crearCategoriaEnAPI(nombre, obtenerToken());
            setNueva('');
            setAviso({ tipo: 'success', texto: `Categoría "${nombre}" creada.` });
            await cargar();
        } catch (error) {
            setAviso({ tipo: 'danger', texto: error.message });
        }
    }

    async function renombrar(categoria, nombre) {
        if (!nombre || nombre === categoria.nombre) return;

        try {
            await categoriaService.renombrarCategoriaEnAPI(categoria.id, nombre, obtenerToken());
            setAviso({ tipo: 'success', texto: `"${categoria.nombre}" ahora se llama "${nombre}".` });
            await Promise.all([cargar(), recargarDesdeAPI()]);
        } catch (error) {
            setAviso({ tipo: 'danger', texto: error.message });
        }
    }

    async function eliminar(categoria) {
        setPorEliminar(null);
        try {
            await categoriaService.eliminarCategoriaEnAPI(categoria.id, obtenerToken());
            setAviso({ tipo: 'success', texto: `Categoría "${categoria.nombre}" eliminada.` });
            await cargar();
        } catch (error) {
            setAviso({ tipo: 'danger', texto: error.message });
        }
    }

    return (
        <PlantillaAdmin roles={['admin']}>
            <h2 className="admin-titulo-seccion">Categorías</h2>

            {aviso && <Alert variant={aviso.tipo}>{aviso.texto}</Alert>}

            {porEliminar && (
                <Alert variant="warning" className="admin-confirmacion">
                    ¿Eliminar la categoría "{porEliminar.nombre}"? Solo se puede si no tiene productos asociados.
                    <span>
                        <Boton texto="Sí, eliminar" variante="danger" className="btn-sm me-2" onClick={() => eliminar(porEliminar)} />
                        <Boton texto="Cancelar" variante="outline-secondary" className="btn-sm" onClick={() => setPorEliminar(null)} />
                    </span>
                </Alert>
            )}

            <form className="reporte-filtros" onSubmit={crear} noValidate>
                <div>
                    <label htmlFor="categoria-nueva" className="form-label">Nueva categoría</label>
                    <input
                        id="categoria-nueva" className="form-control form-control-sm" maxLength={80}
                        value={nueva} onChange={(e) => setNueva(e.target.value)}
                    />
                </div>
                <Boton tipo="submit" texto="Crear categoría" variante="warning" />
            </form>

            {cargando
                ? <p role="status">Cargando categorías…</p>
                : <TablaCategorias categorias={categorias} onRenombrar={renombrar} onEliminar={setPorEliminar} />}
        </PlantillaAdmin>
    );
}

export default PaginaAdminCategorias;

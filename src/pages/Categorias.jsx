import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Container } from 'react-bootstrap';
import GrillaCategorias from '../components/organisms/GrillaCategorias';
import PlantillaPublica from '../components/templates/PlantillaPublica';
import { useProductos } from '../context/ProductosContext';
import { listarCategoriasDesdeAPI } from '../services/categoriaService';
import { useTituloPagina } from '../hooks/useTituloPagina';

function PaginaCategorias() {
    useTituloPagina('Categorías');
    const navigate = useNavigate();
    const { productos } = useProductos();
    const [categoriasApi, setCategoriasApi] = useState(null);

    // Las categorías vienen de la API (tabla categorias); si falla, se deducen de los productos.
    useEffect(() => {
        const controlador = new AbortController();
        listarCategoriasDesdeAPI(controlador.signal)
            .then(setCategoriasApi)
            .catch(() => setCategoriasApi(null));
        return () => controlador.abort();
    }, [productos]);

    const categorias = categoriasApi ?? [...new Set(productos.map((p) => p.categoria))].map((nombre) => ({
        nombre,
        cantidad: productos.filter((p) => p.categoria === nombre).length,
    }));

    function irACategoria(nombre) {
        navigate(`/categorias/${encodeURIComponent(nombre)}`);
    }

    return (
        <PlantillaPublica>
            <Container className="catalogo-contenedor">
                <div className="catalogo-header">
                    <h2 className="catalogo-titulo">Categorías</h2>
                </div>

                <GrillaCategorias
                    categorias={categorias}
                    onSeleccionar={irACategoria}
                />
            </Container>
        </PlantillaPublica>
    );
}

export default PaginaCategorias;

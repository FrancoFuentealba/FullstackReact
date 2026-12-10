// Categorías del catálogo. La lectura es pública; crear, renombrar y eliminar son del administrador.
import { api, pedir, conToken } from './api.js';
import { categoriaDesdeApiDto, categoriaRequestDto } from '../dto/categoria.dto.js';

function exigirToken(token) {
    if (!token) throw new Error('Inicia sesión como administrador');
}

// GET /categorias
export async function listarCategoriasDesdeAPI(signal) {
    const resultado = await pedir(api.get('/categorias', { signal }));
    return (resultado.categorias ?? []).map(categoriaDesdeApiDto);
}

// POST /categorias
export async function crearCategoriaEnAPI(nombre, token) {
    exigirToken(token);
    const resultado = await pedir(api.post('/categorias', categoriaRequestDto({ nombre }), conToken(token)));
    return categoriaDesdeApiDto(resultado.categoria);
}

// PATCH /categorias/:id  (los productos de la categoría pasan al nuevo nombre)
export async function renombrarCategoriaEnAPI(id, nombre, token) {
    exigirToken(token);
    const resultado = await pedir(api.patch(
        `/categorias/${encodeURIComponent(id)}`,
        categoriaRequestDto({ nombre }),
        conToken(token),
    ));
    return categoriaDesdeApiDto(resultado.categoria);
}

// DELETE /categorias/:id  (la API responde 409 si todavía tiene productos)
export async function eliminarCategoriaEnAPI(id, token) {
    exigirToken(token);
    const resultado = await pedir(api.delete(`/categorias/${encodeURIComponent(id)}`, conToken(token)));
    return categoriaDesdeApiDto(resultado.categoria);
}

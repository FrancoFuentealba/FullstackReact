import { beforeEach, describe, expect, it, vi } from 'vitest';

const mocks = vi.hoisted(() => ({ get: vi.fn(), post: vi.fn(), patch: vi.fn(), delete: vi.fn() }));

vi.mock('./api.js', async (original) => ({
    ...(await original()),
    api: { get: mocks.get, post: mocks.post, patch: mocks.patch, delete: mocks.delete },
}));

import {
    crearCategoriaEnAPI,
    eliminarCategoriaEnAPI,
    listarCategoriasDesdeAPI,
    renombrarCategoriaEnAPI,
} from './categoriaService';

const conToken = { headers: { Authorization: 'Bearer token-ficticio' } };

describe('categoriaService', () => {
    beforeEach(() => {
        Object.values(mocks).forEach((mock) => mock.mockReset());
    });

    it('lista las categorías sin token y convierte la respuesta', async () => {
        mocks.get.mockResolvedValue({ data: { categorias: [{ id: 1, nombre: 'Audio', productos: 3 }] } });

        const lista = await listarCategoriasDesdeAPI();

        expect(mocks.get).toHaveBeenCalledWith('/categorias', { signal: undefined });
        expect(lista).toEqual([{ id: '1', nombre: 'Audio', cantidad: 3 }]);
    });

    it('crea una categoría con el nombre recortado y el token', async () => {
        mocks.post.mockResolvedValue({ data: { categoria: { id: 9, nombre: 'Vientos', productos: 0 } } });

        const categoria = await crearCategoriaEnAPI('  Vientos ', 'token-ficticio');

        expect(mocks.post).toHaveBeenCalledWith('/categorias', { nombre: 'Vientos' }, conToken);
        expect(categoria.nombre).toBe('Vientos');
    });

    it('renombra con PATCH /categorias/:id', async () => {
        mocks.patch.mockResolvedValue({ data: { categoria: { id: 2, nombre: 'Audio Pro' } } });

        await renombrarCategoriaEnAPI(2, 'Audio Pro', 'token-ficticio');

        expect(mocks.patch).toHaveBeenCalledWith('/categorias/2', { nombre: 'Audio Pro' }, conToken);
    });

    it('muestra el mensaje de la API si la categoría tiene productos (409)', async () => {
        mocks.delete.mockRejectedValue({ response: { status: 409, data: { error: 'La categoría tiene productos asociados' } } });

        await expect(eliminarCategoriaEnAPI(2, 'token-ficticio')).rejects.toThrow('La categoría tiene productos asociados');
        expect(mocks.delete).toHaveBeenCalledWith('/categorias/2', conToken);
    });

    it('sin token no llama a la API al crear, renombrar o eliminar', async () => {
        await expect(crearCategoriaEnAPI('X', null)).rejects.toThrow('Inicia sesión');
        await expect(renombrarCategoriaEnAPI(1, 'X', null)).rejects.toThrow('Inicia sesión');
        await expect(eliminarCategoriaEnAPI(1, null)).rejects.toThrow('Inicia sesión');
        expect(mocks.post).not.toHaveBeenCalled();
        expect(mocks.patch).not.toHaveBeenCalled();
        expect(mocks.delete).not.toHaveBeenCalled();
    });
});

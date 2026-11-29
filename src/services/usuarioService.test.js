import { beforeEach, describe, expect, it, vi } from 'vitest';

const mocks = vi.hoisted(() => ({ post: vi.fn() }));

vi.mock('./api.js', async (original) => ({
    ...(await original()),
    api: { post: mocks.post },
}));

import { crearUsuarioEnAPI } from './usuarioService';

describe('crearUsuarioEnAPI', () => {
    beforeEach(() => {
        mocks.post.mockReset();
    });

    it('envía POST /usuarios con el token y el rol elegido', async () => {
        mocks.post.mockResolvedValue({
            data: { usuario: { id: 9, nombre: 'Vera', email: 'v@b.cl', rol: 'vendedor', activo: true } },
        });

        const creado = await crearUsuarioEnAPI(
            { nombre: ' Vera ', email: ' V@B.cl ', password: 'ClaveSegura123', rol: 'vendedor' },
            'token-ficticio',
        );

        expect(mocks.post).toHaveBeenCalledWith(
            '/usuarios',
            { nombre: 'Vera', email: 'v@b.cl', password: 'ClaveSegura123', rol: 'vendedor' },
            { headers: { Authorization: 'Bearer token-ficticio' } },
        );
        expect(creado).toMatchObject({ id: '9', email: 'v@b.cl', rol: 'vendedor' });
    });

    it('muestra el mensaje de la API si el correo ya existe (409)', async () => {
        mocks.post.mockRejectedValue({ response: { status: 409, data: { error: 'Ya existe un usuario con ese correo' } } });

        await expect(crearUsuarioEnAPI({ nombre: 'Vera', email: 'v@b.cl', password: 'ClaveSegura123', rol: 'cliente' }, 'token-ficticio'))
            .rejects.toThrow('Ya existe un usuario con ese correo');
    });

    it('sin token no llama a la API', async () => {
        await expect(crearUsuarioEnAPI({}, null)).rejects.toThrow('Inicia sesión');
        expect(mocks.post).not.toHaveBeenCalled();
    });
});

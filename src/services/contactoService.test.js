import { beforeEach, describe, expect, it, vi } from 'vitest';

const mocks = vi.hoisted(() => ({ post: vi.fn() }));

vi.mock('./api.js', async (original) => ({
    ...(await original()),
    api: { post: mocks.post },
}));

import { enviarMensajeContactoEnAPI } from './contactoService';

describe('enviarMensajeContactoEnAPI', () => {
    beforeEach(() => {
        mocks.post.mockReset();
    });

    it('envía los datos normalizados a POST /contacto', async () => {
        mocks.post.mockResolvedValue({ data: { mensaje: { id: 1 } } });

        const resultado = await enviarMensajeContactoEnAPI({
            nombre: ' Ana ', email: ' ANA@Correo.cl ', asunto: ' Consulta ', mensaje: ' Hola, quisiera una cotización. ',
        });

        expect(mocks.post).toHaveBeenCalledWith('/contacto', {
            nombre: 'Ana', email: 'ana@correo.cl', asunto: 'Consulta', mensaje: 'Hola, quisiera una cotización.',
        });
        expect(resultado).toEqual({ id: 1 });
    });

    it('muestra el mensaje de la API cuando rechaza los datos', async () => {
        mocks.post.mockRejectedValue({ response: { status: 400, data: { error: 'Revisa los datos' } } });

        await expect(enviarMensajeContactoEnAPI({})).rejects.toThrow('Revisa los datos');
    });
});

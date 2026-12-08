import { beforeEach, describe, expect, it, vi } from 'vitest';

const mocks = vi.hoisted(() => ({ get: vi.fn() }));

vi.mock('./api.js', async (original) => ({
    ...(await original()),
    api: { get: mocks.get },
}));

import { obtenerReporteVentasDesdeAPI } from './reporteService';

const respuesta = {
    desde: '2026-12-01',
    hasta: '2026-12-31',
    resumen: { pedidos: 3, unidades: '9', total_clp: '170000', ticket_promedio_clp: 56667 },
    por_dia: [{ fecha: '2026-12-01', pedidos: 2, total_clp: '150000' }],
    por_estado: [{ estado: 'preparacion', pedidos: 2, total_clp: '70000' }],
    top_productos: [{ codigo: 'MIC-001', nombre: 'Micrófono', unidades: 7, total_clp: '70000' }],
};

describe('obtenerReporteVentasDesdeAPI', () => {
    beforeEach(() => {
        mocks.get.mockReset();
    });

    it('consulta GET /reportes/ventas con el período y el token, y convierte los números', async () => {
        mocks.get.mockResolvedValue({ data: respuesta });

        const reporte = await obtenerReporteVentasDesdeAPI({ desde: '2026-12-01', hasta: '2026-12-31' }, 'token-ficticio');

        expect(mocks.get).toHaveBeenCalledWith('/reportes/ventas', {
            headers: { Authorization: 'Bearer token-ficticio' },
            params: { desde: '2026-12-01', hasta: '2026-12-31' },
        });
        expect(reporte.resumen).toEqual({ pedidos: 3, unidades: 9, total: 170000, ticketPromedio: 56667 });
        expect(reporte.porDia[0]).toEqual({ fecha: '2026-12-01', pedidos: 2, total: 150000 });
        expect(reporte.topProductos[0]).toMatchObject({ codigo: 'MIC-001', unidades: 7, total: 70000 });
    });

    it('muestra el mensaje de la API si no es administrador (403)', async () => {
        mocks.get.mockRejectedValue({ response: { status: 403, data: { error: 'No tienes permiso para esta acción' } } });

        await expect(obtenerReporteVentasDesdeAPI({ desde: 'a', hasta: 'b' }, 'token-ficticio'))
            .rejects.toThrow('No tienes permiso para esta acción');
    });

    it('sin token no llama a la API', async () => {
        await expect(obtenerReporteVentasDesdeAPI({}, null)).rejects.toThrow('Inicia sesión');
        expect(mocks.get).not.toHaveBeenCalled();
    });
});

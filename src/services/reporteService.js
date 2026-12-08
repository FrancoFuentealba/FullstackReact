// Reportes (solo administrador). La API calcula todo con los pedidos guardados en PostgreSQL.
import { api, pedir, conToken } from './api.js';
import { reporteVentasDesdeApiDto } from '../dto/reporte.dto.js';

// GET /reportes/ventas?desde=AAAA-MM-DD&hasta=AAAA-MM-DD
export async function obtenerReporteVentasDesdeAPI({ desde, hasta }, token) {
    if (!token) throw new Error('Inicia sesión como administrador');

    const resultado = await pedir(api.get('/reportes/ventas', {
        ...conToken(token),
        params: { desde, hasta },
    }));
    return reporteVentasDesdeApiDto(resultado);
}

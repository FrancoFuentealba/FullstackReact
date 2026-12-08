// DTO de salida del reporte de ventas: todo número llega como número (PostgreSQL entrega bigint como texto).
const aNumero = (valor) => Number(valor ?? 0);

export function reporteVentasDesdeApiDto(reporte) {
    return {
        desde: reporte.desde,
        hasta: reporte.hasta,
        resumen: {
            pedidos: aNumero(reporte.resumen?.pedidos),
            unidades: aNumero(reporte.resumen?.unidades),
            total: aNumero(reporte.resumen?.total_clp),
            ticketPromedio: aNumero(reporte.resumen?.ticket_promedio_clp),
        },
        porDia: (reporte.por_dia ?? []).map((fila) => ({
            fecha: fila.fecha,
            pedidos: aNumero(fila.pedidos),
            total: aNumero(fila.total_clp),
        })),
        porEstado: (reporte.por_estado ?? []).map((fila) => ({
            estado: fila.estado,
            pedidos: aNumero(fila.pedidos),
            total: aNumero(fila.total_clp),
        })),
        topProductos: (reporte.top_productos ?? []).map((fila) => ({
            codigo: fila.codigo,
            nombre: fila.nombre,
            unidades: aNumero(fila.unidades),
            total: aNumero(fila.total_clp),
        })),
    };
}

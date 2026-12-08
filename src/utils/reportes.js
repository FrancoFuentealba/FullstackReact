// Utilidades del reporte de ventas.

// Fecha local como AAAA-MM-DD (el formato que entiende la API).
export function aFechaISO(fecha) {
    const anio = fecha.getFullYear();
    const mes = String(fecha.getMonth() + 1).padStart(2, '0');
    const dia = String(fecha.getDate()).padStart(2, '0');
    return `${anio}-${mes}-${dia}`;
}

// Período por defecto: los últimos 30 días, incluido hoy.
export function periodoPorDefecto(hoy = new Date()) {
    const inicio = new Date(hoy.getFullYear(), hoy.getMonth(), hoy.getDate() - 29);
    return { desde: aFechaISO(inicio), hasta: aFechaISO(hoy) };
}

// Devuelve un mensaje de error o '' si el período es válido.
export function validarPeriodo({ desde, hasta }) {
    if (!desde || !hasta) return 'Indica la fecha inicial y la final';
    if (desde > hasta) return 'La fecha inicial no puede ser posterior a la final';
    return '';
}

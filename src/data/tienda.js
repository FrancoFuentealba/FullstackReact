// Datos de la tienda (ubicación referencial en Viña del Mar). Para cambiar el punto del mapa,
// edita latitud y longitud: el mapa, el enlace "Cómo llegar" y la página de contacto se actualizan solos.
export const TIENDA = {
    nombre: 'AudioMax · Tienda y punto de retiro',
    direccion: 'Av. Libertad 1234, Viña del Mar, Región de Valparaíso',
    horario: 'Lunes a viernes de 10:00 a 19:00 · Sábado de 10:00 a 14:00',
    telefono: '+56 32 000 0000',
    correo: 'contacto@audiomax.cl',
    latitud: -33.0245,
    longitud: -71.5518,
};

const DELTA = 0.004;

export function urlMapaIncrustado({ latitud, longitud } = TIENDA) {
    const caja = [longitud - DELTA, latitud - DELTA, longitud + DELTA, latitud + DELTA].join('%2C');
    return `https://www.openstreetmap.org/export/embed.html?bbox=${caja}&layer=mapnik&marker=${latitud}%2C${longitud}`;
}

export function urlMapaGrande({ latitud, longitud } = TIENDA) {
    return `https://www.openstreetmap.org/?mlat=${latitud}&mlon=${longitud}#map=17/${latitud}/${longitud}`;
}

export function urlComoLlegar({ latitud, longitud } = TIENDA) {
    return `https://www.google.com/maps/dir/?api=1&destination=${latitud},${longitud}`;
}

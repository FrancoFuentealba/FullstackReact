// DTO de salida: categoría de la API → formato de la interfaz.
export function categoriaDesdeApiDto(categoria) {
    return {
        id: String(categoria.id),
        nombre: categoria.nombre,
        cantidad: Number(categoria.productos ?? 0),
    };
}

// DTO de entrada: solo viaja el nombre, sin espacios sobrantes.
export function categoriaRequestDto({ nombre }) {
    return { nombre: String(nombre ?? '').trim() };
}

// DTO de entrada: el frontend solo envía código y cantidad; el backend recalcula precios y total.
export function crearPedidoRequestDto({ items, cliente }) {
    return {
        modalidad: cliente?.modalidad === 'retiro' ? 'retiro' : 'despacho',
        cliente: {
            nombre: cliente?.nombre,
            // Con retiro no se envía dirección: el servidor no la necesita.
            ...(cliente?.modalidad === 'retiro' ? {} : { direccion: cliente?.direccion }),
        },
        items: items.map((item) => ({
            codigo: item.producto.codigo,
            cantidad: item.cantidad,
        })),
    };
}

function lineaDesdeApiDto(linea) {
    return {
        codigo: linea.codigo,
        nombre: linea.nombre,
        cantidad: Number(linea.cantidad),
        precio: Number(linea.precio_unitario_clp),
        subtotal: Number(linea.subtotal_clp),
    };
}

// DTO de salida para listados (mis pedidos y panel interno).
export function pedidoDesdeApiDto(pedido, usuario = pedido.usuario) {
    return {
        id: String(pedido.id),
        fecha: pedido.fecha,
        estado: pedido.estado,
        modalidad: pedido.modalidad ?? 'despacho',
        seguimiento: pedido.codigo_seguimiento ?? null,
        usuario,
        total: Number(pedido.total_clp),
        cliente: {
            nombre: pedido.nombre_destinatario,
            direccion: pedido.direccion_entrega,
        },
        lineas: (pedido.lineas ?? []).map(lineaDesdeApiDto),
    };
}

// DTO de salida del pedido recién creado (usa los datos del formulario si la API no los repite).
export function pedidoCreadoDesdeApiDto(pedido, { cliente, email }) {
    return {
        id: pedido.id,
        fecha: pedido.fecha,
        estado: pedido.estado,
        modalidad: pedido.modalidad ?? cliente.modalidad ?? 'despacho',
        seguimiento: pedido.codigo_seguimiento ?? null,
        usuario: email,
        cliente: {
            nombre: pedido.nombre_destinatario ?? cliente.nombre,
            direccion: pedido.direccion_entrega ?? cliente.direccion,
        },
        lineas: pedido.lineas.map(lineaDesdeApiDto),
        total: pedido.total_clp,
    };
}

import { describe, expect, it } from 'vitest';
import { crearLoginRequestDto, crearRegistroRequestDto } from './auth.dto.js';
import { crearProductoRequestDto, productoDesdeApiDto } from './producto.dto.js';
import { usuarioDesdeApiDto, actualizarUsuarioRequestDto, crearUsuarioRequestDto } from './usuario.dto.js';
import { crearPedidoRequestDto, pedidoDesdeApiDto } from './pedido.dto.js';
import { categoriaDesdeApiDto, categoriaRequestDto } from './categoria.dto.js';

describe('DTO', () => {
    it('auth: normaliza correo y renombra clave a password', () => {
        expect(crearLoginRequestDto({ email: ' A@B.cl ', clave: 'x' })).toEqual({ email: 'a@b.cl', password: 'x' });
        expect(crearRegistroRequestDto({ nombre: ' Ana ', email: 'A@B.cl', clave: 'x' }))
            .toEqual({ nombre: 'Ana', email: 'a@b.cl', password: 'x' });
    });

    it('producto: convierte formulario a contrato de API y viceversa', () => {
        const dto = crearProductoRequestDto({
            codigo: ' gtr-1 ', categoria: 'Guitarras', nombre: 'G', marca: 'F', modelo: 'M',
            stock: '4', precio: '1000', descuento: '10', imagen: '/i.jpg',
        });
        expect(dto).toMatchObject({ codigo: 'GTR-1', stock: 4, precio_clp: 1000, descuento_pct: 10, imagen_url: '/i.jpg' });

        expect(productoDesdeApiDto({ codigo: 'A', precio_clp: '1000', descuento_pct: '0', imagen_url: '/i.jpg' }))
            .toMatchObject({ precio: 1000, descuento: 0, imagen: '/i.jpg' });
    });

    it('pedido: la petición envía solo código y cantidad; la respuesta se convierte a números', () => {
        expect(crearPedidoRequestDto({
            items: [{ producto: { codigo: 'A', precio: 99 }, cantidad: 2 }],
            cliente: { nombre: 'Ana', direccion: 'Calle 1', tarjetaFinal: '1234' },
        })).toEqual({
            modalidad: 'despacho',
            cliente: { nombre: 'Ana', direccion: 'Calle 1' },
            items: [{ codigo: 'A', cantidad: 2 }],
        });

        const pedido = pedidoDesdeApiDto({
            id: 7, fecha: 'f', estado: 'preparacion', total_clp: '300', usuario: 'a@b.cl',
            nombre_destinatario: 'Ana', direccion_entrega: 'Calle 1',
            lineas: [{ codigo: 'A', nombre: 'N', cantidad: '2', precio_unitario_clp: '150', subtotal_clp: '300' }],
        });
        expect(pedido).toMatchObject({ id: '7', total: 300, usuario: 'a@b.cl' });
        expect(pedido.lineas[0]).toMatchObject({ cantidad: 2, precio: 150, subtotal: 300 });
    });

    it('pedido: con retiro en tienda no se envía dirección y la respuesta trae modalidad y seguimiento', () => {
        expect(crearPedidoRequestDto({
            items: [{ producto: { codigo: 'A' }, cantidad: 1 }],
            cliente: { nombre: 'Ana', direccion: 'ignorada', modalidad: 'retiro' },
        })).toEqual({
            modalidad: 'retiro',
            cliente: { nombre: 'Ana' },
            items: [{ codigo: 'A', cantidad: 1 }],
        });

        expect(pedidoDesdeApiDto({
            id: 8, fecha: 'f', estado: 'despachado', total_clp: '100', usuario: 'a@b.cl',
            nombre_destinatario: 'Ana', direccion_entrega: 'Calle 1',
            modalidad: 'despacho', codigo_seguimiento: 'CHX-1', lineas: [],
        })).toMatchObject({ modalidad: 'despacho', seguimiento: 'CHX-1' });

        // Pedidos antiguos sin los campos nuevos se tratan como despacho sin código.
        expect(pedidoDesdeApiDto({
            id: 9, fecha: 'f', estado: 'preparacion', total_clp: '1', nombre_destinatario: 'A',
            direccion_entrega: 'x', lineas: [],
        })).toMatchObject({ modalidad: 'despacho', seguimiento: null });
    });

    it('usuario: la salida usa id texto y la entrada solo envía lo que cambia', () => {
        expect(usuarioDesdeApiDto({ id: 3, nombre: 'Ana', email: 'a@b.cl', rol: 'cliente', activo: true, creado_en: 'f' }))
            .toEqual({ id: '3', nombre: 'Ana', email: 'a@b.cl', rol: 'cliente', activo: true, creadoEn: 'f' });

        expect(actualizarUsuarioRequestDto({ activo: true })).toEqual({ activo: true });
        expect(actualizarUsuarioRequestDto({ nombre: ' Ana ', email: ' A@B.cl ', rol: 'vendedor' }))
            .toEqual({ nombre: 'Ana', email: 'a@b.cl', rol: 'vendedor' });
    });

    it('usuario: crear normaliza el correo y deja el rol elegido', () => {
        expect(crearUsuarioRequestDto({ nombre: ' Vera ', email: ' V@B.cl ', password: 'ClaveSegura123', rol: 'vendedor' }))
            .toEqual({ nombre: 'Vera', email: 'v@b.cl', password: 'ClaveSegura123', rol: 'vendedor' });
        expect(crearUsuarioRequestDto({ nombre: 'Ana', email: 'a@b.cl', password: 'ClaveSegura123' }).rol).toBe('cliente');
    });

    it('categoría: la salida usa id texto y cantidad numérica; la entrada recorta el nombre', () => {
        expect(categoriaDesdeApiDto({ id: 4, nombre: 'Bajos', productos: '2' }))
            .toEqual({ id: '4', nombre: 'Bajos', cantidad: 2 });
        expect(categoriaDesdeApiDto({ id: 5, nombre: 'Vientos' })).toMatchObject({ cantidad: 0 });
        expect(categoriaRequestDto({ nombre: '  Vientos ' })).toEqual({ nombre: 'Vientos' });
    });
});

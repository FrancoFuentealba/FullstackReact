import { describe, it, expect } from 'vitest';
import { revisarItems, calcularTotalPedido, filtrarPorUsuario, filtrarPedidosPorCliente, ESTADOS_PEDIDO, ETIQUETAS_ESTADO } from './pedidos';

// Catálogo ACTUAL.
const catalogo = [
    { codigo: 'GTR-001', nombre: 'Guitarra', precio: 450000, stock: 3 },
    { codigo: 'PED-001', nombre: 'Pedal', precio: 50000, stock: 1 },
    { codigo: 'BAT-001', nombre: 'Batería', precio: 439000, stock: 0 },
];

// El carrito guarda una copia del producto de cuando se agregó.
const enCarrito = (producto, cantidad) => ({ producto, cantidad });

describe('revisarItems', () => {
    it('deja pasar los productos con stock suficiente y calcula el subtotal', () => {
        const { lineas, problemas } = revisarItems([enCarrito(catalogo[0], 2)], catalogo);

        expect(problemas).toEqual([]);
        expect(lineas).toEqual([
            { codigo: 'GTR-001', nombre: 'Guitarra', precio: 450000, cantidad: 2, subtotal: 900000 },
        ]);
    });

    it('usa el precio ACTUAL del catálogo, no el de la copia guardada en el carrito', () => {
        const copiaVieja = { codigo: 'GTR-001', nombre: 'Guitarra', precio: 100, stock: 3 };

        const { lineas } = revisarItems([enCarrito(copiaVieja, 1)], catalogo);

        expect(lineas[0].precio).toBe(450000);
    });

    it('informa cuántas unidades quedan cuando no alcanza el stock', () => {
        const { lineas, problemas } = revisarItems([enCarrito(catalogo[0], 5)], catalogo);

        expect(lineas).toEqual([]);
        expect(problemas).toEqual(['Guitarra: solo quedan 3 unidades']);
    });

    it('usa el singular cuando queda una sola unidad', () => {
        const { problemas } = revisarItems([enCarrito(catalogo[1], 2)], catalogo);

        expect(problemas).toEqual(['Pedal: solo queda 1 unidad']);
    });

    it('informa un producto agotado', () => {
        const { problemas } = revisarItems([enCarrito(catalogo[2], 1)], catalogo);

        expect(problemas).toEqual(['Batería está agotado']);
    });

    it('informa un producto que el administrador eliminó del catálogo', () => {
        const eliminado = { codigo: 'XXX-999', nombre: 'Teclado', precio: 1, stock: 1 };

        const { problemas } = revisarItems([enCarrito(eliminado, 1)], catalogo);

        expect(problemas).toEqual(['Teclado ya no está disponible']);
    });
});

describe('calcularTotalPedido', () => {
    it('suma los subtotales de las líneas', () => {
        expect(calcularTotalPedido([{ subtotal: 900000 }, { subtotal: 50000 }])).toBe(950000);
    });

    it('devuelve 0 sin líneas', () => {
        expect(calcularTotalPedido([])).toBe(0);
    });
});

describe('filtrarPorUsuario', () => {
    const pedidos = [
        { id: 'PED-0001', usuario: 'ana@correo.cl' },
        { id: 'PED-0002', usuario: 'luis@correo.cl' },
        { id: 'PED-0003', usuario: null },
    ];

    it('deja solo los pedidos de ese correo, sin distinguir mayúsculas', () => {
        expect(filtrarPorUsuario(pedidos, 'ANA@correo.cl')).toEqual([{ id: 'PED-0001', usuario: 'ana@correo.cl' }]);
    });

    it('devuelve una lista vacía si no hay sesión (correo vacío o null)', () => {
        expect(filtrarPorUsuario(pedidos, null)).toEqual([]);
        expect(filtrarPorUsuario(pedidos, '')).toEqual([]);
    });
});


describe('ETIQUETAS_ESTADO', () => {
    it('tiene un texto legible para cada etapa del pedido', () => {
        for (const estado of ESTADOS_PEDIDO) {
            expect(ETIQUETAS_ESTADO[estado]).toBeTruthy();
        }
        expect(ETIQUETAS_ESTADO.preparacion).toBe('En preparación');
    });
});


describe('filtrarPedidosPorCliente', () => {
    const pedidos = [
        { id: '1', usuario: 'ana@correo.cl', cliente: { nombre: 'Ana Pérez' } },
        { id: '2', usuario: 'beto@correo.cl', cliente: { nombre: 'Beto Soto' } },
    ];

    it('sin texto devuelve todos los pedidos', () => {
        expect(filtrarPedidosPorCliente(pedidos, '')).toHaveLength(2);
        expect(filtrarPedidosPorCliente(pedidos, '   ')).toHaveLength(2);
    });

    it('filtra por correo o por nombre, sin distinguir mayúsculas', () => {
        expect(filtrarPedidosPorCliente(pedidos, 'BETO@correo.cl').map((p) => p.id)).toEqual(['2']);
        expect(filtrarPedidosPorCliente(pedidos, 'pérez').map((p) => p.id)).toEqual(['1']);
        expect(filtrarPedidosPorCliente(pedidos, 'nadie')).toEqual([]);
    });
});

import { describe, it, expect } from 'vitest';
import { ENTRADAS_BLOG, buscarEntrada } from './blog';
import { TIENDA, urlComoLlegar, urlMapaIncrustado } from './tienda';

describe('blog', () => {
    it('tiene al menos dos entradas con slug único y contenido', () => {
        expect(ENTRADAS_BLOG.length).toBeGreaterThanOrEqual(2);
        expect(new Set(ENTRADAS_BLOG.map((e) => e.slug)).size).toBe(ENTRADAS_BLOG.length);
        ENTRADAS_BLOG.forEach((entrada) => {
            expect(entrada.titulo).not.toBe('');
            expect(entrada.parrafos.length).toBeGreaterThan(0);
        });
    });

    it('busca una entrada por slug y devuelve null si no existe', () => {
        expect(buscarEntrada(ENTRADAS_BLOG[0].slug)).toBe(ENTRADAS_BLOG[0]);
        expect(buscarEntrada('no-existe')).toBeNull();
    });
});

describe('datos de la tienda', () => {
    it('los enlaces del mapa usan las coordenadas de la tienda', () => {
        expect(urlMapaIncrustado()).toContain(`marker=${TIENDA.latitud}%2C${TIENDA.longitud}`);
        expect(urlComoLlegar()).toContain(`destination=${TIENDA.latitud},${TIENDA.longitud}`);
    });
});

import { describe, it, expect } from 'vitest';
import { aFechaISO, periodoPorDefecto, validarPeriodo } from './reportes';

describe('utilidades del reporte de ventas', () => {
    it('formatea la fecha local como AAAA-MM-DD', () => {
        expect(aFechaISO(new Date(2026, 0, 5))).toBe('2026-01-05');
    });

    it('el período por defecto son los últimos 30 días incluido hoy', () => {
        expect(periodoPorDefecto(new Date(2026, 11, 7))).toEqual({ desde: '2026-11-08', hasta: '2026-12-07' });
    });

    it('valida que existan ambas fechas y que no estén invertidas', () => {
        expect(validarPeriodo({ desde: '', hasta: '2026-12-01' })).toMatch(/Indica/);
        expect(validarPeriodo({ desde: '2026-12-02', hasta: '2026-12-01' })).toMatch(/posterior/);
        expect(validarPeriodo({ desde: '2026-12-01', hasta: '2026-12-01' })).toBe('');
    });
});

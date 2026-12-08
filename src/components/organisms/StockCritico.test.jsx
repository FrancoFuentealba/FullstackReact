import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import StockCritico from './StockCritico';

const productos = [
    { codigo: 'BAT-001', nombre: 'Batería', stock: 0 },
    { codigo: 'AMP-001', nombre: 'Amplificador', stock: 3 },
];

describe('StockCritico', () => {
    it('lista los productos bajo el umbral y distingue los agotados', () => {
        render(<StockCritico productos={productos} umbral={5} />);

        expect(screen.getByText('Batería')).toBeInTheDocument();
        expect(screen.getByText('Agotado')).toBeInTheDocument();
        expect(screen.getByText('Stock bajo')).toBeInTheDocument();
        expect(screen.getByText(/menor o igual a 5 unidades/)).toBeInTheDocument();
    });

    it('avisa cuando ningún producto está bajo el umbral', () => {
        render(<StockCritico productos={[]} umbral={2} />);

        expect(screen.getByText('Ningún producto está bajo el umbral.')).toBeInTheDocument();
    });

    it('muestra el error de la API', () => {
        render(<StockCritico productos={[]} umbral={5} error="No tienes permiso" />);

        expect(screen.getByRole('alert')).toHaveTextContent('No tienes permiso');
    });
});

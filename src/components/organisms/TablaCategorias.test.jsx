import { describe, it, expect, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import TablaCategorias from './TablaCategorias';

const categorias = [
    { id: '1', nombre: 'Audio', cantidad: 3 },
    { id: '2', nombre: 'Vientos', cantidad: 0 },
];

describe('TablaCategorias', () => {
    it('lista las categorías con su cantidad de productos', () => {
        render(<TablaCategorias categorias={categorias} />);

        expect(screen.getByText('Audio')).toBeInTheDocument();
        expect(screen.getByText('3')).toBeInTheDocument();
        expect(screen.getByText('Vientos')).toBeInTheDocument();
    });

    it('permite renombrar una categoría en la misma fila', async () => {
        const onRenombrar = vi.fn();
        render(<TablaCategorias categorias={categorias} onRenombrar={onRenombrar} />);

        await userEvent.click(screen.getAllByRole('button', { name: 'Renombrar' })[0]);
        const campo = screen.getByLabelText('Nuevo nombre de Audio');
        await userEvent.clear(campo);
        await userEvent.type(campo, '  Audio Pro ');
        await userEvent.click(screen.getByRole('button', { name: 'Guardar' }));

        expect(onRenombrar).toHaveBeenCalledWith(categorias[0], 'Audio Pro');
    });

    it('pide eliminar la categoría elegida', async () => {
        const onEliminar = vi.fn();
        render(<TablaCategorias categorias={categorias} onEliminar={onEliminar} />);

        await userEvent.click(screen.getAllByRole('button', { name: 'Eliminar' })[1]);

        expect(onEliminar).toHaveBeenCalledWith(categorias[1]);
    });

    it('avisa cuando no hay categorías', () => {
        render(<TablaCategorias categorias={[]} />);

        expect(screen.getByText('Aún no hay categorías.')).toBeInTheDocument();
    });
});

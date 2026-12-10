import { describe, it, expect, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import FormularioPerfil from './FormularioPerfil';

const usuario = { id: '3', nombre: 'Ana Pérez', email: 'ana@correo.cl', rol: 'cliente' };

describe('FormularioPerfil', () => {
    it('muestra los datos actuales y el rol sin poder cambiarlo', () => {
        render(<FormularioPerfil usuario={usuario} />);

        expect(screen.getByLabelText('Nombre')).toHaveValue('Ana Pérez');
        expect(screen.getByLabelText('Correo')).toHaveValue('ana@correo.cl');
        expect(screen.getByText('cliente')).toBeInTheDocument();
        expect(screen.queryByLabelText(/rol/i)).not.toBeInTheDocument();
    });

    it('guarda solo nombre y correo cuando son válidos', async () => {
        const onGuardar = vi.fn();
        render(<FormularioPerfil usuario={usuario} onGuardar={onGuardar} />);

        const nombre = screen.getByLabelText('Nombre');
        await userEvent.clear(nombre);
        await userEvent.type(nombre, '  Ana María Pérez ');
        await userEvent.click(screen.getByRole('button', { name: 'Guardar cambios' }));

        expect(onGuardar).toHaveBeenCalledWith({ nombre: 'Ana María Pérez', email: 'ana@correo.cl' });
    });

    it('no guarda con un correo inválido', async () => {
        const onGuardar = vi.fn();
        render(<FormularioPerfil usuario={usuario} onGuardar={onGuardar} />);

        const correo = screen.getByLabelText('Correo');
        await userEvent.clear(correo);
        await userEvent.type(correo, 'sin-arroba');
        await userEvent.click(screen.getByRole('button', { name: 'Guardar cambios' }));

        expect(onGuardar).not.toHaveBeenCalled();
        expect(screen.getByText('Ingresa un correo válido')).toBeInTheDocument();
    });
});

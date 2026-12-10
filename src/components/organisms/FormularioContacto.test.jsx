import { describe, it, expect, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import FormularioContacto from './FormularioContacto';

describe('FormularioContacto', () => {
    it('no envía y muestra errores cuando faltan datos', async () => {
        const onEnviar = vi.fn();
        render(<FormularioContacto onEnviar={onEnviar} />);

        await userEvent.click(screen.getByRole('button', { name: 'Enviar mensaje' }));

        expect(onEnviar).not.toHaveBeenCalled();
        expect(screen.getByText('El nombre es obligatorio')).toBeInTheDocument();
        expect(screen.getByText('El correo es obligatorio')).toBeInTheDocument();
        expect(screen.getByText('El asunto es obligatorio')).toBeInTheDocument();
        expect(screen.getByText('El mensaje es obligatorio')).toBeInTheDocument();
    });

    it('rechaza un mensaje demasiado corto', async () => {
        const onEnviar = vi.fn();
        render(<FormularioContacto onEnviar={onEnviar} />);

        await userEvent.type(screen.getByLabelText('Nombre'), 'Ana');
        await userEvent.type(screen.getByLabelText('Correo'), 'ana@correo.cl');
        await userEvent.type(screen.getByLabelText('Asunto'), 'Consulta');
        await userEvent.type(screen.getByLabelText('Mensaje'), 'Hola');
        await userEvent.click(screen.getByRole('button', { name: 'Enviar mensaje' }));

        expect(onEnviar).not.toHaveBeenCalled();
        expect(screen.getByText(/al menos 10 caracteres/)).toBeInTheDocument();
    });

    it('envía los datos cuando el formulario es válido', async () => {
        const onEnviar = vi.fn();
        render(<FormularioContacto onEnviar={onEnviar} />);

        await userEvent.type(screen.getByLabelText('Nombre'), 'Ana');
        await userEvent.type(screen.getByLabelText('Correo'), 'ana@correo.cl');
        await userEvent.type(screen.getByLabelText('Asunto'), 'Consulta');
        await userEvent.type(screen.getByLabelText('Mensaje'), 'Quisiera saber si hay stock de amplificadores.');
        await userEvent.click(screen.getByRole('button', { name: 'Enviar mensaje' }));

        expect(onEnviar).toHaveBeenCalledWith({
            nombre: 'Ana',
            email: 'ana@correo.cl',
            asunto: 'Consulta',
            mensaje: 'Quisiera saber si hay stock de amplificadores.',
        });
    });
});

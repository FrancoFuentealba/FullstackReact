import { useState } from 'react';
import { Form, Alert } from 'react-bootstrap';
import CampoFormulario from '../molecules/CampoFormulario';
import Boton from '../atoms/Boton';
import { validarDatosContacto, sinErrores } from '../../utils/validaciones';

const VACIO = { nombre: '', email: '', asunto: '', mensaje: '' };

// Formulario de contacto con validación en el navegador; la API vuelve a validar al guardar.
function FormularioContacto(props) {
    const [datos, setDatos] = useState(VACIO);
    const [errores, setErrores] = useState(VACIO);

    function manejarCambio(evento) {
        setDatos({ ...datos, [evento.target.name]: evento.target.value });
    }

    function alEnviar(evento) {
        evento.preventDefault();
        const nuevos = validarDatosContacto(datos);
        setErrores(nuevos);

        if (sinErrores(nuevos) && props.onEnviar) {
            props.onEnviar(datos);
        }
    }

    return (
        <Form onSubmit={alEnviar} noValidate>
            <CampoFormulario id="nombre" name="nombre" etiqueta="Nombre" valor={datos.nombre} onChange={manejarCambio} error={errores.nombre} />
            <CampoFormulario id="email" name="email" tipo="email" etiqueta="Correo" valor={datos.email} onChange={manejarCambio} error={errores.email} />
            <CampoFormulario id="asunto" name="asunto" etiqueta="Asunto" valor={datos.asunto} onChange={manejarCambio} error={errores.asunto} />

            <div className="campo-formulario">
                <label htmlFor="mensaje" className="form-label campo-formulario-etiqueta">Mensaje</label>
                <textarea
                    id="mensaje" name="mensaje" rows={5} maxLength={2000}
                    className={`form-control ${errores.mensaje ? 'is-invalid' : ''}`}
                    value={datos.mensaje} onChange={manejarCambio}
                />
                {errores.mensaje && <p className="campo-formulario-error text-danger">{errores.mensaje}</p>}
            </div>

            {props.resultado && <Alert variant={props.resultado.tipo} className="mt-2">{props.resultado.texto}</Alert>}

            <Boton tipo="submit" texto={props.enviando ? 'Enviando…' : 'Enviar mensaje'} deshabilitado={props.enviando} />
        </Form>
    );
}

export default FormularioContacto;

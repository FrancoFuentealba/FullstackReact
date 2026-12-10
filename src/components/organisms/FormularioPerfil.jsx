import { useState } from 'react';
import { Form, Alert } from 'react-bootstrap';
import CampoFormulario from '../molecules/CampoFormulario';
import Boton from '../atoms/Boton';
import { validarDatosPerfil, sinErrores } from '../../utils/validaciones';

// Perfil editable: nombre y correo. El rol se muestra pero no se puede cambiar desde aquí.
function FormularioPerfil(props) {
    const [datos, setDatos] = useState({ nombre: props.usuario.nombre, email: props.usuario.email });
    const [errores, setErrores] = useState({ nombre: '', email: '' });

    function manejarCambio(evento) {
        setDatos({ ...datos, [evento.target.name]: evento.target.value });
    }

    function alEnviar(evento) {
        evento.preventDefault();
        const nuevos = validarDatosPerfil(datos);
        setErrores(nuevos);

        if (sinErrores(nuevos) && props.onGuardar) {
            props.onGuardar({ nombre: datos.nombre.trim(), email: datos.email.trim() });
        }
    }

    return (
        <Form onSubmit={alEnviar} noValidate>
            <CampoFormulario
                id="nombre" name="nombre" etiqueta="Nombre"
                valor={datos.nombre} onChange={manejarCambio} error={errores.nombre}
            />
            <CampoFormulario
                id="email" name="email" tipo="email" etiqueta="Correo"
                valor={datos.email} onChange={manejarCambio} error={errores.email}
            />
            <p className="perfil-rol">Tu rol: <strong>{props.usuario.rol}</strong> (solo un administrador puede cambiarlo)</p>

            {props.mensaje && <Alert variant={props.mensaje.tipo}>{props.mensaje.texto}</Alert>}

            <Boton tipo="submit" texto={props.guardando ? 'Guardando…' : 'Guardar cambios'} deshabilitado={props.guardando} />
        </Form>
    );
}

export default FormularioPerfil;

import { useState } from "react";
import { Form } from "react-bootstrap";
import CampoFormulario from "../molecules/CampoFormulario";
import CampoSelector from "../molecules/CampoSelector";
import Boton from "../atoms/Boton";
import { validarDatosCheckout, sinErrores } from "../../utils/validaciones";

const DATOS_VACIOS = { nombre: '', direccion: '', tarjeta: '', modalidad: 'despacho' };
const ERRORES_VACIOS = { nombre: '', direccion: '', tarjeta: '' };
const OPCIONES_MODALIDAD = [
    { valor: 'despacho', texto: 'Despacho a domicilio' },
    { valor: 'retiro', texto: 'Retiro en tienda' },
];

function FormularioCheckout(props) {
    const [datos, setDatos] = useState(DATOS_VACIOS);
    const [errores, setErrores] = useState(ERRORES_VACIOS);

    function manejarCambio(e) {
        setDatos({ ...datos, [e.target.name]: e.target.value });
    }

    function alPagar(evento) {
        evento.preventDefault();

        const nuevosErrores = validarDatosCheckout(datos);
        setErrores(nuevosErrores);

        if (sinErrores(nuevosErrores) && props.onPagar) {
            props.onPagar({
                nombre: datos.nombre.trim(),
                modalidad: datos.modalidad,
                direccion: datos.modalidad === 'retiro' ? '' : datos.direccion.trim(),
                tarjetaFinal: datos.tarjeta.replace(/\s/g, '').slice(-4),
            });
        }
    }

    return (
        <Form onSubmit={alPagar} noValidate className="formulario-checkout">
            <h4 className="mb-3">Datos de Entrega y Pago</h4>
            <CampoFormulario
                id="nombre" name="nombre" etiqueta="Nombre completo"
                valor={datos.nombre} onChange={manejarCambio} error={errores.nombre}
            />
            <CampoSelector
                id="modalidad" name="modalidad" etiqueta="Modalidad de entrega"
                opciones={OPCIONES_MODALIDAD}
                valor={datos.modalidad} onChange={manejarCambio}
            />
            {datos.modalidad === 'despacho' ? (
                <CampoFormulario
                    id="direccion" name="direccion" etiqueta="Dirección de envío"
                    valor={datos.direccion} onChange={manejarCambio} error={errores.direccion}
                />
            ) : (
                <p className="checkout-aviso">
                    Retirarás tu pedido en la tienda de Viña del Mar. No necesitas indicar dirección.
                </p>
            )}
            <CampoFormulario
                id="tarjeta" name="tarjeta" etiqueta="Número de Tarjeta"
                placeholder="1234 5678 9012 3456"
                valor={datos.tarjeta} onChange={manejarCambio} error={errores.tarjeta}
            />
            <Boton tipo="submit" texto="Confirmar Pago" variante="success" className="w-100" />
        </Form>
    );
}

export default FormularioCheckout;
import { useState } from 'react';
import { Container } from 'react-bootstrap';
import PlantillaPublica from '../components/templates/PlantillaPublica';
import FormularioContacto from '../components/organisms/FormularioContacto';
import { TIENDA } from '../data/tienda';
import { enviarMensajeContactoEnAPI } from '../services/contactoService';
import { useTituloPagina } from '../hooks/useTituloPagina';

function PaginaContacto() {
    useTituloPagina('Contacto');

    const [resultado, setResultado] = useState(null);
    const [enviando, setEnviando] = useState(false);
    const [version, setVersion] = useState(0);

    async function enviar(datos) {
        setEnviando(true);
        setResultado(null);
        try {
            await enviarMensajeContactoEnAPI(datos);
            setResultado({ tipo: 'success', texto: `Gracias, ${datos.nombre.trim()}. Recibimos tu mensaje y te responderemos por correo.` });
            setVersion((actual) => actual + 1); // limpia el formulario
        } catch (error) {
            setResultado({ tipo: 'danger', texto: error.message });
        } finally {
            setEnviando(false);
        }
    }

    return (
        <PlantillaPublica>
            <Container className="info-contenedor">
                <h2 className="mis-pedidos-titulo">Contacto</h2>
                <p>
                    {TIENDA.direccion}<br />
                    Teléfono: {TIENDA.telefono} · Correo: {TIENDA.correo}<br />
                    {TIENDA.horario}
                </p>
                <FormularioContacto key={version} onEnviar={enviar} enviando={enviando} resultado={resultado} />
            </Container>
        </PlantillaPublica>
    );
}

export default PaginaContacto;

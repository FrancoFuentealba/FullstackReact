// Formulario de contacto: POST /contacto (público). El mensaje queda guardado en PostgreSQL.
import { api, pedir } from './api.js';

export async function enviarMensajeContactoEnAPI({ nombre, email, asunto, mensaje }) {
    const resultado = await pedir(api.post('/contacto', {
        nombre: String(nombre ?? '').trim(),
        email: String(email ?? '').trim().toLowerCase(),
        asunto: String(asunto ?? '').trim(),
        mensaje: String(mensaje ?? '').trim(),
    }));
    return resultado.mensaje;
}

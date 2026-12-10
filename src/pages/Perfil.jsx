import { useState } from 'react';
import { Container } from 'react-bootstrap';
import PlantillaPublica from '../components/templates/PlantillaPublica';
import FormularioPerfil from '../components/organisms/FormularioPerfil';
import { useAuth } from '../context/AuthContext';
import { obtenerToken } from '../services/authService';
import { actualizarUsuarioSesion } from '../services/sesion';
import { actualizarUsuarioEnAPI } from '../services/usuarioService';
import { useTituloPagina } from '../hooks/useTituloPagina';

// Perfil del usuario: PATCH /usuarios/:id con su propio id. La API no deja cambiar rol ni estado a quien no es admin.
function PaginaPerfil() {
    useTituloPagina('Mi perfil');

    const { usuario } = useAuth();
    const [mensaje, setMensaje] = useState(null);
    const [guardando, setGuardando] = useState(false);

    async function guardar(cambios) {
        setGuardando(true);
        setMensaje(null);
        try {
            const actualizado = await actualizarUsuarioEnAPI(usuario.id, cambios, obtenerToken());
            actualizarUsuarioSesion({ ...usuario, nombre: actualizado.nombre, email: actualizado.email });
            setMensaje({ tipo: 'success', texto: 'Tus datos se actualizaron.' });
        } catch (error) {
            setMensaje({ tipo: 'danger', texto: error.message });
        } finally {
            setGuardando(false);
        }
    }

    return (
        <PlantillaPublica>
            <Container className="perfil-contenedor">
                <h2 className="mis-pedidos-titulo">Mi perfil</h2>
                <FormularioPerfil key={usuario.id} usuario={usuario} onGuardar={guardar} mensaje={mensaje} guardando={guardando} />
            </Container>
        </PlantillaPublica>
    );
}

export default PaginaPerfil;

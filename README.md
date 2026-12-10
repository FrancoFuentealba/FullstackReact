# AudioMax · Sonido Vivo

**Equipo:** Los Androides
**Integrantes:** Cristóbal Aguilera, Franco Fuentealba Arce y Aaron Hernández
**Asignatura:** DSY1104 · Desarrollo Fullstack II · 2026
**Caso:** Sonido Vivo (AudioMax)

## Repositorios

- Frontend React: [FullstackReact](https://github.com/FrancoFuentealba/FullstackReact)
- Backend Node.js: [sonidovivo-backend](https://github.com/aaronhernandez2006/sonidovivo-backend)
- Documentación interactiva del API (Swagger), con el backend ejecutándose: `http://18.212.147.94:3000/api/docs`. Su contrato OpenAPI está versionado en `src/openapi.json` dentro del repositorio backend.

## Descripción y funcionalidades

Sitio web para vender instrumentos y accesorios musicales. Incluye catálogo, filtros por categoría, búsqueda y ofertas; detalle de productos; carrito; registro e inicio de sesión con tres roles (cliente, vendedor, admin); checkout de pago simulado; historial y detalle de pedidos; y paneles de administración de productos, inventario, pedidos y usuarios (incluida la creación de usuarios con rol).

El frontend consulta el catálogo, autentica usuarios y envía compras e historial al backend. El stock y los precios definitivos se validan/calculan en servidor. El backend es responsable de persistir usuarios, catálogo y pedidos en PostgreSQL.

## Tecnologías

React 19, Vite, React Bootstrap, React Router DOM, Axios, Vitest, Testing Library, Node.js, Express, PostgreSQL en AWS RDS y JWT. La descripción de arquitectura, configuración, controles y rutas implementadas está en el [README del backend](https://github.com/aaronhernandez2006/sonidovivo-backend#readme).

## Cómo ejecutar el frontend

Requiere Node.js y npm. La API debe estar ejecutándose para que catálogo, login, compras e historial puedan comunicarse con el backend.

```bash
npm ci
npm run dev -- --host   # --host permite abrir desde otra máquina (puerto 5173)
npm run test:run
npm run build
```

Vite usa el proxy `/api` definido en `vite.config.js` durante el desarrollo. Si el backend corre en otra máquina (por ejemplo otra instancia EC2), crear un archivo `.env.local` con solo esta línea (usar la IP privada del backend):

```text
VITE_PROXY_TARGET=http://<IP-privada-backend>:3000
```

Sin esa variable el proxy apunta a `http://127.0.0.1:3000`. En producción, la configuración del host web debe enrutar `/api` al servidor backend y usar HTTPS. No incluir valores secretos en Vite ni en variables `VITE_*`, porque esas variables pueden acabar en el bundle público.

## Usuarios y credenciales

No se publican credenciales de prueba en este README. Registra una cuenta cliente desde `/registro` y úsala para iniciar sesión. El alta pública siempre asigna el rol `cliente`; las cuentas `admin` se provisionan mediante un procedimiento restringido en backend/base de datos. No almacenar ni compartir contraseñas o tokens en Git, capturas, consola o informes.

**Roles:** `cliente` (compra y ve sus pedidos), `vendedor` (pedidos e inventario) y `admin` (todo lo anterior, más productos y usuarios). Un admin crea cuentas con rol desde `/admin/usuarios`.

**Sesión:** el token y el usuario se guardan en `sessionStorage` (clave `sesion`): se conservan al recargar la pestaña y se borran al cerrar la pestaña, cerrar sesión, expirar el token (1 h) o recibir un `401`. Al cargar la aplicación se llama a `GET /api/v1/usuarios/:id` para confirmar que el token siga vigente y la cuenta activa; si no, se limpia la sesión. Las rutas privadas usan el guard `RutaProtegida`, que redirige a `/login` si no hay sesión o el rol no alcanza. El carrito persiste por separado.

## Estructura

```text
src/
├── components/       # Atomic Design: atoms, molecules, organisms y templates
├── pages/            # Catálogo, detalle, checkout, historial, detalle de pedido y administración
├── context/          # Estado compartido: carrito, productos, autenticación y pedidos
├── services/         # Capa de servicios sobre Axios (api.js), sesión (sesion.js) y un servicio por recurso
├── dto/              # Mapeo entre las respuestas del backend y los modelos del frontend
├── hooks/            # Hooks propios
├── utils/            # Validaciones y funciones reutilizables
└── App.jsx           # Providers y rutas
```

Las pruebas `*.test.js` y `*.test.jsx` están junto al módulo relacionado. Vitest y Testing Library cubren utilidades, servicios, contextos, componentes y páginas.

## Rutas principales del frontend

| Ruta | Función |
|---|---|
| `/` | Inicio |
| `/catalogo`, `/categorias`, `/categorias/:nombre` | Catálogo y categorías |
| `/ofertas`, `/buscar?q=` | Ofertas y búsqueda |
| `/producto/:id` | Detalle de producto |
| `/carrito`, `/checkout` | Carrito y compra (retiro en tienda o despacho a domicilio) |
| `/compra-exitosa`, `/compra-fallida` | Resultado de la compra |
| `/login`, `/registro` | Sesión y registro |
| `/nosotros`, `/contacto`, `/ubicacion`, `/blog`, `/blog/:slug` | Páginas informativas: quiénes somos, formulario de contacto (guarda el mensaje en la API), mapa de la tienda y blog |
| `/perfil` | Perfil editable (nombre y correo; requiere sesión) |
| `/mis-pedidos`, `/pedidos/:id` | Historial y detalle de pedido (sesión; el detalle ajeno devuelve 403) |
| `/admin/pedidos`, `/admin/inventario` | Admin y vendedor (seguimiento de despachos y stock crítico) |
| `/admin/productos`, `/admin/categorias`, `/admin/usuarios`, `/admin/reportes` | Solo admin (categorías, usuarios y reportes de ventas por período) |

`/checkout` también exige sesión. Cualquier otra ruta muestra la página de no encontrado.

Flujo de capas: Página → Context → Service → `api.js` (Axios, agrega el `Bearer`) → backend `/api/v1`.

## Pruebas y estado

Las pruebas se ejecutan con `npm run test:run` (Vitest + Testing Library); el equipo confirmó que pasan en la rama `main`. Vuelve a ejecutar `npm run test:run` y `npm run build` después de cualquier cambio local. La verificación real de endpoints, roles y base de datos se describe en el [README del backend](https://github.com/aaronhernandez2006/sonidovivo-backend#avance-y-resultados-comprobados).

## Material académico

ERS y documentos del equipo: [carpeta Google Drive](https://drive.google.com/drive/u/2/folders/1_5g77gu0gb3D_mR7W476sDRTItrswFoy). El ERD está en el [README del backend](https://github.com/aaronhernandez2006/sonidovivo-backend#modelo-de-datos).

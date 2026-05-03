# Mercado Vecino - Marketplace

Proyecto de marketplace para los hitos de Desafío Latam. Incluye documentación de diseño, base de datos, contrato API REST, backend Express y frontend React.

## Estructura de carpetas

```text
marketplace-hito1/
  frontend/
    package.json
    index.html
    src/
      main.jsx
      App.jsx
      context/
      components/
      pages/
      services/
  backend/
    package.json
    src/
      server.js
      db.js
      routes.js
  database/
    schema.sql
    seed.sql
  docs/
    01-boceto-vistas.md
    02-navegacion.md
    03-dependencias.md
    04-base-datos.md
    05-contrato-api.md
    06-hito-2-frontend.md
```

## Ejecutar Frontend

Desde la raiz del proyecto:

```bash
npm start
```

Luego abre:

```text
http://localhost:5173
```

Tambien puedes ejecutar directamente:

```bash
cd frontend
npm install
npm run dev
```

Para simular vistas privadas, usa el boton **Ingresar demo** en la pantalla de inicio de sesion. El frontend usa React Router, Context API, hooks y `localStorage` para persistencia del prototipo.

## Ejecutar Backend

```bash
cd backend
npm install
npm run dev
```

Configura una variable de entorno `DATABASE_URL` para conectar PostgreSQL:

```env
PORT=3000
DATABASE_URL=postgres://postgres:TU_PASSWORD@localhost:5432/marketplace_hito1
JWT_SECRET=clave_secreta_desarrollo
```

El archivo de ejemplo está en `backend/.env.example`.

Pruebas rápidas:

```text
http://localhost:3000/api/health
http://localhost:3000/api/categories
http://localhost:3000/api/posts
http://localhost:3000/api/posts/1
```

## Base De Datos

Crear una base PostgreSQL llamada `marketplace_hito1` o ajustar `DATABASE_URL` al nombre utilizado.

Ejecutar los archivos en este orden:

```text
database/schema.sql
database/seed.sql
```

## Entregables de la rúbrica

### Hito 1

- Boceto de vistas: `docs/01-boceto-vistas.md` y prototipo en `frontend/`.
- Navegación pública/privada: `docs/02-navegacion.md`.
- Dependencias frontend/backend: `docs/03-dependencias.md`.
- Tablas, atributos y relaciones: `docs/04-base-datos.md` y `database/schema.sql`.
- Contrato API REST con request/response: `docs/05-contrato-api.md`.

### Hito 2

- Proyecto React/Vite con dependencias: `frontend/package.json`.
- React Router con rutas publicas, privadas, `Link` y redireccion programatica: `frontend/src/App.jsx`.
- Componentes reutilizables con props y renderizacion dinamica: `frontend/src/components/`.
- Hooks para estado y reactividad: paginas, componentes y contexto.
- Context API para estado global: `frontend/src/context/MarketplaceContext.jsx`.
- Detalle explicito: `docs/06-hito-2-frontend.md`.

## Funcionalidades Del Prototipo

- Página principal pública.
- Registro de usuarios.
- Inicio de sesión demo.
- Galería de publicaciones.
- Detalle de publicación.
- Mi perfil privado.
- Crear publicación con imagen.
- Editar publicación.
- Cambiar o quitar imagen.
- Eliminar publicación.

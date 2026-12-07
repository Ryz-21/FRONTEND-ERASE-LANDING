# Changelog

Cambios de la landing de Érase (React + TypeScript + Vite).

## [0.3.0] - 2026-12-07

### Added

- La landing consume datos reales de la API:
  - `GET /api/public/library` para títulos e idiomas.
  - `GET /api/public/community` para lectores.
- `stats.service.ts` y `stats.model.ts` en la capa de servicios y modelos.

### Changed

- Se retiraron las valoraciones inventadas (4,9 con 8.240 reseñas) y las
  estrellas de los libros destacados y testimonios. Sin sistema de reseñas
  real, es mejor no mostrar una cifra falsa.
- "amigos" reemplazado por "usuarios" en todos los textos.
- El hero muestra "—" mientras carga o si la API no responde.

### Verified

- `npm run build`.

## [0.2.0] - 2026-12-07

### Added

- Rutas de cliente con React Router:
  - `/` landing
  - `/login`
  - `/registro`
- Páginas `Login` y `Register` con layout editorial compartido (`AuthLayout`).
- Capa de servicios para la API:
  - `api.service.ts`: `fetch` con cookies, manejo de errores (`ApiError`).
  - `auth.service.ts`: login, registro, `me`, logout y recuperación.
- Modelos separados del contenido: libro, categoría, testimonio y usuario.
- Configuración por entorno: `VITE_API_URL` (`.env.example` incluido).
- `public/_redirects` para el fallback SPA en Cloudflare Pages.
- Los formularios validan en cliente y llaman a la API real, con estado de
  carga y mensajes de error legibles.

### Changed

- `data.ts` se dividió en `models/` y `data/content.ts`.
- La estructura ahora es `models/`, `services/`, `data/`, `components/` y `pages/`.

### Verified

- `npm run build` (62 módulos, sin errores de TypeScript).

## [0.1.0] - 2026-12-07

### Added

- Landing completa a partir del diseño de Figma: hero, destacados, géneros,
  beneficios, cómo funciona, lector, testimonios, donaciones, newsletter y footer.
- Dirección editorial propia en rojo, blanco y negro, con Bodoni Moda, Inter
  y Space Mono.
- Portadas tipográficas en CSS, animaciones de entrada con `IntersectionObserver`
  y respeto por `prefers-reduced-motion`.
- Menú móvil accesible, selector de monto de donación y newsletter con
  consentimiento.

---

## Nota: el backend es Hono, no Express

La API de Érase vive en `ERASE-API` y corre en **Cloudflare Workers** con
**Hono**. No se usó Express porque:

- Workers no ofrece el servidor HTTP de Node; trabaja con `Request`/`Response`.
- Express depende de `req`/`res` de Node y en Workers requiere `nodejs_compat`,
  con middlewares que fallan por APIs emuladas parcialmente.
- Hono está diseñado para ese runtime, es ligero, tipado y con middleware
  nativo para CORS, cookies y cabeceras.
- D1 y R2 se usan como bindings del entorno, algo que Hono expone con tipos.

El detalle completo de la decisión está en `ERASE-API/CHANGELOG.md`.

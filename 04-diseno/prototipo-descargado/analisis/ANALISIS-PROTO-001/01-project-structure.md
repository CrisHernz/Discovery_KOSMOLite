# 01 — Estructura del proyecto

## Tecnologías confirmadas por código

| Elemento | Evidencia |
|----------|-----------|
| React 19 + React DOM 19 | `package.json` |
| Vite 8 | `package.json`, `vite.config.ts` |
| TypeScript 5.7 | `package.json`, `tsconfig.json` |
| Tailwind CSS 4 con `@tailwindcss/vite` | `package.json`, `vite.config.ts`, `src/index.css` |
| oxfmt | `package.json` |
| Figma Make | `.figma/make/`, `vite.config.ts`, `AGENTS.md` |
| Sin router | No hay dependencia de router ni `BrowserRouter`, `Routes` o `Route` en `src/` |

## Puntos de entrada

| Archivo | Función |
|---------|---------|
| `index.html` | Shell HTML con `#root`; carga `src/main.tsx` |
| `src/main.tsx` | Monta `App` en `#root` y carga `src/index.css` |
| `src/App.tsx` | Componente raíz; contiene toda la interfaz y el estado de navegación |
| `package.json` | Dependencias y scripts `dev`, `build`, `preview`, `format` |
| `vite.config.ts` | Configuración de React, Tailwind y plugins de Figma Make |

## Archivos relevantes

| Archivo | Contenido |
|---------|-----------|
| `src/App.tsx` | 4 123 líneas; componentes, datos simulados, estado y transiciones |
| `src/index.css` | 742 líneas; variables visuales y estilos globales; media queries en 1000, 800 y 540 px |
| `index.html` | Shell con marcadores `figma:lang`, `figma:title`, `figma:head-*` y `figma:body-*` |
| `docs/flujo-etapas-1-2-kosmo.md` | Documentación funcional del flujo de negocio y aplicación |
| `.figma/make/site.json` | Configuración del sitio de Figma Make |
| `AGENTS.md` / `CLAUDE.md` | Instrucciones de desarrollo del proyecto |
| `public/favicon.svg` | Icono estático |

## Organización de la interfaz

La interfaz no está dividida en archivos por pantalla. `src/App.tsx` concentra:

- Componentes base: `Icon`, `Button`, `Field`, `MarkdownEditor`, `Status`, `DocumentStatusSelect`, `Modal`, `Logo`.
- Vistas: `Home`, `Workspace`.
- Documentos: `StageOneDocument`, `StageTwoDocument`, `RequirementsDocument`.
- Paneles: `AiDrawer`, `RequirementsDrawer`, `ScopeReviewModal`, `Sidebar`.

## Navegación

No hay rutas URL ni historial del navegador. La aplicación mantiene dos estados:

- `screen: "home" | "workspace"` en `App`.
- `stage: 0 | 1 | 2` en `Workspace`.

Por tanto, recargar la página vuelve a `Home` y no existen enlaces profundos, botones atrás del navegador ni rutas protegidas.

## Datos y persistencia

- Los proyectos, actores, funcionalidades y requisitos son datos simulados en memoria (`src/App.tsx:333-443`, `1354-1451`).
- Los cambios se conservan mientras el componente está montado.
- No hay API, base de datos, autenticación ni `localStorage`.
- El flujo de proyecto nuevo no agrega el proyecto a la lista de `Home`; abre el workspace con el contexto fijo “Barbería” (`src/App.tsx:3880-3904`, `850-892`, `2938-2966`).

## Archivos excluidos del análisis

- `.figma/make/*`: scripts de infraestructura de Figma Make; no representan pantallas.
- `pnpm-lock.yaml`: dependencias.
- `node_modules`, `.git`, `.env`: no presentes en el snapshot.

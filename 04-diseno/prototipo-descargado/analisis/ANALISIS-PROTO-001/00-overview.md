# 00 — Descripción general

## Fuente analizada

- **Prototipo:** `PROTOTIPO-001`
- **Snapshot:** `SNAPSHOT-PROTO-20261026-024855`
- **Hash de contenido:** `85baf246839533a9251a67f8153fe206e27d05f54b432591e38720c249f8619f`
- **Hash de origen:** `3243ec74a41c5ee052d3bb2edf84ee8ca7ec261a623124209fe02c05c48192fc`
- **Tipo:** export ZIP de Figma Make
- **Modo:** solo lectura, inspección de código
- **Alcance:** estructura de la aplicación; no se ejecutó ni se inspeccionó visualmente

## Estructura general

La aplicación es una SPA React 19 construida con Vite 8, TypeScript y Tailwind CSS 4. El punto de montaje es `index.html` → `src/main.tsx` → `src/App.tsx`.

No hay router ni rutas URL. La navegación se implementa con estado local:

- `App` alterna entre `home` y `workspace` (`src/App.tsx:3880-3882`).
- `Workspace` alterna entre tres etapas mediante `stage` (`src/App.tsx:2602-2609`).
- El workspace se abre en la etapa 1 desde “Abrir” y en la etapa 0 al confirmar un proyecto nuevo (`src/App.tsx:3894-3904`).

## Vistas principales

| ID | Vista | Implementación | Estado de evidencia |
|----|-------|----------------|---------------------|
| `PANTALLA-PROTO-001` | Página principal de proyectos | `Home`, `src/App.tsx:504-824` | `confirmed_by_code` |
| `PANTALLA-PROTO-002` | Workspace — Comprender el negocio | `Workspace` con `stage = 0`, `src/App.tsx:2602-3878` | `confirmed_by_code` |
| `PANTALLA-PROTO-003` | Workspace — Lo que hará la aplicación | `Workspace` con `stage = 1`; `StageTwoDocument`, `src/App.tsx:1453-2031` | `confirmed_by_code` |
| `PANTALLA-PROTO-004` | Workspace — Validar el comportamiento | `Workspace` con `stage = 2` | `confirmed_by_code` |

## Diálogos y paneles

La aplicación usa 18 overlays o paneles, entre ellos:

- Flujo de proyecto nuevo en cuatro pasos (`src/App.tsx:3908-4078`).
- Cuenta (`src/App.tsx:4080-4117`).
- Editar y eliminar proyecto en `Home` (`src/App.tsx:807-849`).
- Asistente KOSMO (`AiDrawer`, `src/App.tsx:895-1102`).
- Historial (`src/App.tsx:3348-3455`).
- Resumen de salud de etapa 2 (`src/App.tsx:3264-3340`).
- Requisitos (`RequirementsDrawer`, `src/App.tsx:2181-2600`).
- Alcance del MVP (`ScopeReviewModal`, `src/App.tsx:2033-2179`).
- Editor de actor, funcionalidad o requisito (`src/App.tsx:3564-3778`).
- Confirmación de eliminación de funcionalidad (`src/App.tsx:1985-2031`).
- Edición genérica de sección (`src/App.tsx:3456-3551`).
- Revisión final (`src/App.tsx:3780-3878`).
- Aviso de impacto tipo toast (`src/App.tsx:3861-3878`).
- Desglose de progreso de etapa 2 (`src/App.tsx:3059-3103`).

## Limitaciones del análisis

- No se ejecutó la aplicación ni se abrió en navegador.
- No se verificaron visualmente layout, responsive, foco, teclado ni lectores de pantalla.
- No se evaluó usabilidad, accesibilidad ni fidelidad visual.
- No se verificó el comportamiento de las integraciones de Figma Make.

# 02 — Inventario de pantallas

## Criterio

Se consideran pantallas las vistas que ocupan el área principal y cambian por estado de aplicación. Los diálogos, drawers y popovers se registran como overlays en la sección 2.2. El archivo `index.html` no es una pantalla: es el shell de montaje.

## 2.1 Pantallas

### PANTALLA-PROTO-001 — Página principal de proyectos

| Campo | Valor |
|-------|-------|
| Nombre | Página principal de proyectos |
| Propósito aparente | Ver proyectos, continuar el proyecto activo y crear uno nuevo |
| Ruta | `null` |
| Archivo principal | `src/App.tsx` |
| Componente | `Home` (`src/App.tsx:504-824`) |
| Layout | `home-page`: header, main, tarjetas de proyecto y explicación de etapas |
| Componentes principales | `Logo`, `Button`, `Status`, tarjetas `project-card` / `new-card`, `Modal` de edición y eliminación |
| Navegación visible | Logo, avatar de cuenta, “Nuevo proyecto”, tarjeta de continuación, tarjetas de proyecto, “Cómo funciona KOSMO” |
| Controles | Búsqueda por nombre, filtro por estado, menú de proyecto, “Cambiar nombre”, “Eliminar proyecto”, “Crear un nuevo proyecto” |
| Estados | Proyecto “En progreso”; menú de proyecto abierto/cerrado; modales de nombre y eliminación; toast de confirmación |
| Overlays asociados | `OVL-001` a `OVL-007` |
| Evidencia | JSX y handlers en `src/App.tsx:504-849` |
| Certeza | `confirmed_by_code` |

### PANTALLA-PROTO-002 — Workspace: Comprender el negocio

| Campo | Valor |
|-------|-------|
| Nombre | Workspace — Comprender el negocio |
| Propósito aparente | Revisar y editar el documento del negocio, aprobarlo y avanzar |
| Ruta | `null` |
| Archivo principal | `src/App.tsx` |
| Componente | `Workspace` con `stage = 0`; documento en `StageOneDocument` (`src/App.tsx:1168-1266`) |
| Layout | Sidebar fija + header + wizard de tres etapas + navegación de etapa + índice lateral + documento |
| Componentes principales | `Sidebar`, `Wizard`, `StageOneDocument`, `MarkdownEditor`, `RenderedMarkdown`, `DocumentStatusSelect`, `AiDrawer` |
| Navegación visible | Sidebar “Proyectos” y proyecto activo; wizard; “Etapa anterior” / “Proyectos”; “Continuar a la siguiente etapa”; índice de secciones |
| Controles | Editar documento; guardar; cambiar estado “En revisión” / “Aprobado”; abrir asistente; historial; contraer sidebar; cambiar de sección |
| Estados | Documento en revisión; aprobado; edición; guardando; cambios sin guardar; toast de impacto |
| Overlays asociados | `OVL-008` (IA), `OVL-009` (historial), `OVL-017` (toast) |
| Evidencia | JSX y handlers en `src/App.tsx:2602-3227`, `1168-1266` |
| Certeza | `confirmed_by_code` |

### PANTALLA-PROTO-003 — Workspace: Lo que hará la aplicación

| Campo | Valor |
|-------|-------|
| Nombre | Workspace — Lo que hará la aplicación |
| Propósito aparente | Revisar actores, confirmar funcionalidades, editar requisitos y revisar el alcance del MVP |
| Ruta | `null` |
| Archivo principal | `src/App.tsx` |
| Componente | `Workspace` con `stage = 1`; `StageTwoDocument` (`src/App.tsx:1453-2031`) |
| Layout | Mismo shell del workspace; actores plegables; tarjetas de funcionalidades; resumen de alcance |
| Componentes principales | `Sidebar`, wizard, `StageTwoDocument`, tarjetas de actor, `feature-card`, `RequirementsDrawer`, `ScopeReviewModal`, `Modal` de entidad |
| Navegación visible | Wizard, “Etapa anterior”, “Continuar”, índice de secciones (Clientes, Administración, Barberos, Alcance del MVP), desglose de progreso |
| Controles | Crear/editar/confirmar/descartar actor; crear/editar/eliminar funcionalidad; incluir o quitar del MVP; ver requisitos; editar requisito; revisar alcance |
| Estados | Actor sugerido/confirmado; funcionalidad con/sin requisitos; requisitos propuestos/confirmados/pendientes; alcance MVP; progreso por actor; toast |
| Overlays asociados | `OVL-008`, `OVL-009`, `OVL-010`, `OVL-011`, `OVL-012`, `OVL-013`, `OVL-014`, `OVL-016`, `OVL-017`, `OVL-018` |
| Evidencia | JSX y handlers en `src/App.tsx:1453-2600`, `2602-3227` |
| Certeza | `confirmed_by_code` |

### PANTALLA-PROTO-004 — Workspace: Validar el comportamiento

| Campo | Valor |
|-------|-------|
| Nombre | Workspace — Validar el comportamiento |
| Propósito aparente | Revisar escenarios, reglas y especificaciones; abrir la revisión final |
| Ruta | `null` |
| Archivo principal | `src/App.tsx` |
| Componente | `Workspace` con `stage = 2`; secciones estáticas de `stageContent[2]` (`src/App.tsx:390-435`) |
| Layout | Mismo shell del workspace; cuatro secciones de documento con estado y botón “Editar” |
| Componentes principales | `Sidebar`, wizard, `document-section`, `Status`, `Modal` de edición genérica, `Modal` de revisión final |
| Navegación visible | Wizard, “Etapa anterior”, “Revisar preparación”, índice de secciones (Escenarios, Reglas, Especificaciones, Revisión final) |
| Controles | Editar sección; “Ver origen” en sección derivada; abrir asistente; historial; “Revisar preparación” |
| Estados | Secciones confirmadas/pendientes; edición; revisión final; preparado/no preparado; toast |
| Overlays asociados | `OVL-008`, `OVL-009`, `OVL-015`, `OVL-016`, `OVL-017` |
| Evidencia | JSX en `src/App.tsx:3105-3227`, `3780-3878` |
| Certeza | `confirmed_by_code` |

## 2.2 Overlays y paneles

| ID | Nombre | Tipo | Pantalla base | Evidencia | Certeza |
|----|--------|------|---------------|-----------|---------|
| `OVL-001` | Nuevo proyecto: nombre y descripción | Modal | `PANTALLA-PROTO-001` | `src/App.tsx:3912-3940` | `confirmed_by_code` |
| `OVL-002` | Nuevo proyecto: idea | Modal | `PANTALLA-PROTO-001` | `src/App.tsx:3942-3974` | `confirmed_by_code` |
| `OVL-003` | Nuevo proyecto: aclaración | Modal | `PANTALLA-PROTO-001` | `src/App.tsx:3976-4019` | `confirmed_by_code` |
| `OVL-004` | Nuevo proyecto: confirmación | Modal | `PANTALLA-PROTO-001` | `src/App.tsx:4021-4078` | `confirmed_by_code` |
| `OVL-005` | Cuenta | Modal | `PANTALLA-PROTO-001` | `src/App.tsx:4080-4117` | `confirmed_by_code` |
| `OVL-006` | Editar nombre del proyecto | Modal | `PANTALLA-PROTO-001` | `src/App.tsx:769-804` | `confirmed_by_code` |
| `OVL-007` | Eliminar proyecto | Modal | `PANTALLA-PROTO-001` | `src/App.tsx:806-848` | `confirmed_by_code` |
| `OVL-008` | Asistente KOSMO | Drawer lateral | `PANTALLA-PROTO-002`–`PANTALLA-PROTO-004` | `src/App.tsx:895-1102` | `confirmed_by_code` |
| `OVL-009` | Historial de actividad | Modal | `PANTALLA-PROTO-002`–`PANTALLA-PROTO-004` | `src/App.tsx:3348-3455` | `confirmed_by_code` |
| `OVL-010` | Resumen de salud de Etapa 2 | Modal | `PANTALLA-PROTO-003` | `src/App.tsx:3264-3347` | `confirmed_by_code` |
| `OVL-011` | Requisitos de una funcionalidad | Drawer | `PANTALLA-PROTO-003` | `src/App.tsx:2181-2600` | `confirmed_by_code` |
| `OVL-012` | Revisar alcance del MVP | Modal | `PANTALLA-PROTO-003` | `src/App.tsx:2033-2179` | `confirmed_by_code` |
| `OVL-013` | Crear/editar actor, funcionalidad o requisito | Modal | `PANTALLA-PROTO-003` | `src/App.tsx:3563-3778` | `confirmed_by_code` |
| `OVL-014` | Confirmar eliminación de funcionalidad | Modal | `PANTALLA-PROTO-003` | `src/App.tsx:1985-2031` | `confirmed_by_code` |
| `OVL-015` | Editar sección genérica | Modal | `PANTALLA-PROTO-004` | `src/App.tsx:3456-3551` | `confirmed_by_code` |
| `OVL-016` | Revisión final / preparación | Modal | `PANTALLA-PROTO-003`–`PANTALLA-PROTO-004` | `src/App.tsx:3779-3860` | `confirmed_by_code` |
| `OVL-017` | Aviso de impacto | Toast | `PANTALLA-PROTO-002`–`PANTALLA-PROTO-004` | `src/App.tsx:3861-3878` | `confirmed_by_code` |
| `OVL-018` | Desglose de progreso por actor | Popover | `PANTALLA-PROTO-003` | `src/App.tsx:3059-3103` | `confirmed_by_code` |

## 2.3 Corrección al inventario automático

`prototype-intake` propuso `index.html` como pantalla candidata (`CAND-PANTALLA-PROTO-001`). El análisis confirma que `index.html` es solo el shell HTML; la pantalla real es `PANTALLA-PROTO-001` implementada por `Home` en `src/App.tsx`.

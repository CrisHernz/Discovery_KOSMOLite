# 04 — Estructura de navegación

## 4.1 Modelo de navegación

No hay router. La aplicación usa dos estados:

- `App.screen`: `"home"` o `"workspace"` (`src/App.tsx:3880-3882`).
- `Workspace.stage`: `0`, `1` o `2` (`src/App.tsx:2602-2609`).

Consecuencias verificables:

- No existen rutas URL, enlaces profundos, historial del navegador ni rutas protegidas.
- Recargar la página restablece `screen = "home"` y `stage` al valor inicial.
- La navegación es una máquina de estados en memoria.

## 4.2 Rutas

| Tipo | Cantidad | Evidencia |
|------|----------|-----------|
| Rutas URL | 0 | No hay router ni cambios de `location`/`history` en el código |
| Rutas declaradas | 0 | No hay configuración de rutas |
| Rutas protegidas | 0 | No hay guardas de ruta |
| Pantallas | 4 | `PANTALLA-PROTO-001` a `PANTALLA-PROTO-004` |
| Overlays/paneles | 18 | `OVL-001` a `OVL-018` |

## 4.3 Entradas

| Punto de entrada | Estado resultante | Evidencia |
|------------------|-------------------|-----------|
| Carga inicial | `screen = "home"`, `Home` | `src/App.tsx:3881` |
| “Abrir” en tarjeta de continuación | `screen = "workspace"`, `initialStage = 1` | `src/App.tsx:3894-3904` |
| Clic en tarjeta de proyecto abierto | `screen = "workspace"`, `initialStage = 1` | `src/App.tsx:625`, `3894-3904` |
| Confirmar proyecto nuevo | `screen = "workspace"`, `initialStage = 0` | `src/App.tsx:4046-4055` |
| “Proyectos” en workspace | `screen = "home"` | `src/App.tsx:3004-3007`, `2938-2941` |

## 4.4 Transiciones principales

| ID | Origen | Disparador | Destino | Condición | Fuente | Estado |
|----|--------|------------|---------|-----------|--------|--------|
| `TR-01` | `PANTALLA-PROTO-001` | “Nuevo proyecto” | `OVL-001` | — | `src/App.tsx:564`, `3912` | `confirmed_by_code` |
| `TR-02` | `OVL-001` | “Continuar” | `OVL-002` | Nombre no vacío | `src/App.tsx:3929-3937` | `confirmed_by_code` |
| `TR-03` | `OVL-002` | “Analizar idea” | `OVL-003` | Idea no vacía | `src/App.tsx:3964-3972` | `confirmed_by_code` |
| `TR-04` | `OVL-003` | “Continuar” | `OVL-004` | — | `src/App.tsx:3998-4017` | `confirmed_by_code` |
| `TR-05` | `OVL-004` | “Confirmar y crear proyecto” | `PANTALLA-PROTO-002` | — | `src/App.tsx:4046-4057` | `confirmed_by_code` |
| `TR-06` | `PANTALLA-PROTO-001` | “Abrir” / tarjeta de proyecto | `PANTALLA-PROTO-003` | Proyecto abierto | `src/App.tsx:580`, `625`, `3894-3904` | `confirmed_by_code` |
| `TR-07` | `PANTALLA-PROTO-002` | “Proyectos” | `PANTALLA-PROTO-001` | — | `src/App.tsx:3004-3007` | `confirmed_by_code` |
| `TR-08` | `PANTALLA-PROTO-002` | “Continuar a la siguiente etapa” | `PANTALLA-PROTO-003` | `businessStatus === "approved"` | `src/App.tsx:2896-2898`, `3016-3020` | `confirmed_by_code` |
| `TR-09` | `PANTALLA-PROTO-003` | “Etapa anterior” | `PANTALLA-PROTO-002` | — | `src/App.tsx:3004-3007` | `confirmed_by_code` |
| `TR-10` | `PANTALLA-PROTO-003` | “Continuar a la siguiente etapa” | `OVL-010` | — | `src/App.tsx:2900-2903`, `3016-3020` | `confirmed_by_code` |
| `TR-11` | `OVL-010` | “Continuar a la Etapa 3” / “Continuar de todos modos” | `PANTALLA-PROTO-004` | — | `src/App.tsx:3282-3299` | `confirmed_by_code` |
| `TR-12` | `PANTALLA-PROTO-004` | “Etapa anterior” | `PANTALLA-PROTO-003` | — | `src/App.tsx:3004-3007` | `confirmed_by_code` |
| `TR-13` | `PANTALLA-PROTO-004` | “Revisar preparación” | `OVL-016` | — | `src/App.tsx:2885-2888`, `3016-3020` | `confirmed_by_code` |
| `TR-14` | `PANTALLA-PROTO-003` | “Revisar preparación” | `OVL-016` | Se permite abrir sin pasar por `PANTALLA-PROTO-004` | `src/App.tsx:2885-2888`, `3016-3020` | `confirmed_by_code` |
| `TR-15` | `PANTALLA-PROTO-002`–`PANTALLA-PROTO-004` | “Abrir asistente” | `OVL-008` | — | `src/App.tsx:2957-2961` | `confirmed_by_code` |
| `TR-16` | `PANTALLA-PROTO-002`–`PANTALLA-PROTO-004` | “Historial” | `OVL-009` | — | `src/App.tsx:2949-2956` | `confirmed_by_code` |
| `TR-17` | `PANTALLA-PROTO-003` | “Ver requisitos” / salud de requisitos | `OVL-011` | Funcionalidad existente | `src/App.tsx:1874-1892`, `3235-3262` | `confirmed_by_code` |
| `TR-18` | `PANTALLA-PROTO-003` | “Revisar alcance” | `OVL-012` | — | `src/App.tsx:1983-1984`, `3552-3561` | `confirmed_by_code` |
| `TR-19` | `PANTALLA-PROTO-003` | Crear/editar actor, funcionalidad o requisito | `OVL-013` | — | `src/App.tsx:1500-1510`, `3563-3778` | `confirmed_by_code` |
| `TR-20` | `PANTALLA-PROTO-001` | Avatar de cuenta | `OVL-005` | — | `src/App.tsx:546-551`, `4080-4117` | `confirmed_by_code` |
| `TR-21` | `PANTALLA-PROTO-002`–`PANTALLA-PROTO-004` | “Revisar ahora” en toast de impacto | `PANTALLA-PROTO-004` | — | `src/App.tsx:3870-3874` | `confirmed_by_code` |

## 4.5 Guardas y condiciones

| Condición | Efecto | Evidencia |
|-----------|--------|-----------|
| Documento de negocio sin aprobar | El botón “Continuar” está deshabilitado en Etapa 1 | `src/App.tsx:3016-3020` |
| Documento con cambios sin guardar | Al continuar, se activa edición y se evita avanzar | `src/App.tsx:2887-2895` |
| `businessStatus` cambia a “En revisión” al editar | Se revoca la aprobación | `src/App.tsx:2908-2912`, `3145-3157` |
| Etapa 2 con requisitos MVP sin revisar | Se abre resumen de salud; se puede continuar | `src/App.tsx:2899-2903`, `3264-3347` |
| Toast de impacto | “Revisar ahora” salta a `PANTALLA-PROTO-004` sin guardas | `src/App.tsx:3861-3876` |

## 4.6 Observaciones de navegación

- El wizard superior no es interactivo; solo muestra progreso (`div`, sin `onClick`).
- El botón del proyecto en el sidebar no tiene `onClick`; no navega.
- El avatar del workspace no tiene `onClick`; la cuenta solo se abre desde `Home`.
- `OVL-016` puede abrirse desde `PANTALLA-PROTO-003` sin haber pasado por `PANTALLA-PROTO-004`.
- No hay confirmación de descarte para cambios sin guardar; el documento se autoguarda a los 800 ms.

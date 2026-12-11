---
artifact_id: "ANALISIS-PROTO-001"
artifact_type: "prototype_context"
title: "Contexto estructural del prototipo descargado — KOSMO v0.1"
version: "0.2.0"
status: pending_approval
source_prototype_id: "PROTOTIPO-001"
source_prototype_reference: "04-diseno/prototipo-descargado/fuente/SNAPSHOT-PROTO-20261026-024855/contenido/"
source_snapshot_id: "SNAPSHOT-PROTO-20261026-024855"
source_snapshot_hash: "85baf246839533a9251a67f8153fe206e27d05f54b432591e38720c249f8619f"
source_snapshot_origin_hash: "3243ec74a41c5ee052d3bb2edf84ee8ca7ec261a623124209fe02c05c48192fc"
source_snapshot: "SNAPSHOT-PROTO-20261026-024855 · 2026-10-26T02:48:55.598Z"
source_type: "export"
analysis_mode: "design_baseline"
analysis_scope: "full"
analysis_status: "completed"
output_location: "04-diseno/prototipo-descargado/analisis/ANALISIS-PROTO-001/"
route_screens_verified: 0
uncertainties_count: 12
reconciliation_status: "completed"
reconciled_artifacts: ["MAPA-NAVEGACION-001", "PANTALLAS-001", "PROTOTIPO-001"]
related_navigation_map: "MAPA-NAVEGACION-001"
related_change: null
created_at: "2026-10-21T00:00:00Z"
created_by: "opencode"
updated_at: "2026-10-26T00:00:00Z"
evidence_origin: "mixed"
sources: ["PROTOTIPO-001", "INSTRUCCION-PROTO-002", "PANTALLAS-001", "MAPA-NAVEGACION-001", "SNAPSHOT-PROTO-20261026-024855"]
related_artifacts: ["PROTOTIPO-001", "INSTRUCCION-PROTO-002", "PANTALLAS-001", "MAPA-NAVEGACION-001", "PLAN-PRUEBA-001", "TAREA-PRUEBA-001", "TAREA-PRUEBA-002", "TAREA-PRUEBA-003"]
tags: ["prototipo", "analisis-estructural", "navegacion"]

approval:
  required: true
  status: pending
  reviewed_by: null
  reviewed_at: null
  comments: ""
  requested_changes: []

change_history:
  - version: "0.2.0"
    changed_at: "2026-10-26T00:00:00Z"
    changed_by: "opencode"
    change_description: "Análisis estructural completado sobre SNAPSHOT-PROTO-20261026-024855; se documentaron 4 pantallas, 18 overlays, 21 transiciones y la reconciliación con MAPA-NAVEGACION/PANTALLAS."
    previous_status: "draft"
  - version: "0.1.0"
    changed_at: "2026-10-21T00:00:00Z"
    changed_by: "opencode"
    change_description: "Contenedor inicial de ANALISIS-PROTO; sin hallazgos."
    previous_status: "draft"
---

# Contexto estructural del prototipo descargado — KOSMO v0.1

> **Estado:** análisis completado, pendiente de aprobación humana. Describe estructura; no evalúa usabilidad ni fidelidad visual.

## 1. Identificación y snapshot

- **ID:** `ANALISIS-PROTO-001`
- **Prototipo registrado:** `PROTOTIPO-001`
- **Instrucción de origen:** `INSTRUCCION-PROTO-002` (v1.0.0)
- **Referencia de la fuente:** `04-diseno/prototipo-descargado/fuente/SNAPSHOT-PROTO-20261026-024855/contenido/`
- **Tipo de fuente:** `export`
- **Snapshot de fuente:** `SNAPSHOT-PROTO-20261026-024855` (`85baf246839533a9251a67f8153fe206e27d05f54b432591e38720c249f8619f`)
- **Hash de origen:** `3243ec74a41c5ee052d3bb2edf84ee8ca7ec261a623124209fe02c05c48192fc`
- **Snapshot:** ZIP “Prototipo web de KOSMO.zip”, capturado el 2026-10-26T02:48:55.598Z
- **Modo de análisis:** `design_baseline`
- **Fecha de análisis:** 2026-10-26
- **Analizado por:** opencode

## 2. Alcance del análisis

- **Alcance:** `full` sobre el código del snapshot.
- **Qué se inspeccionó:** `package.json`, `vite.config.ts`, `index.html`, `src/main.tsx`, `src/App.tsx`, `src/index.css`, documentación y estructura de `.figma/make/`.
- **Qué no se pudo inspeccionar:** ejecución en navegador, interacción real, responsive renderizado, foco, contraste, lectores de pantalla y comportamiento de Figma Make.
- **Limitaciones:** análisis de solo lectura; no es una evaluación de usabilidad.

## 3. Salida del análisis

- **Ubicación:** `04-diseno/prototipo-descargado/analisis/ANALISIS-PROTO-001/`
- **Documentos:** `00-overview.md` a `07-uncertainties.md`
- **Datos estructurados:** `data/prototype-context.json`
- **Validación del JSON:** válido
- **Estado del análisis:** `completed`

## 4. Resumen estructural

- **Tecnologías identificadas:** React 19, React DOM 19, Vite 8, TypeScript 5.7, Tailwind CSS 4, oxfmt, Figma Make.
- **Puntos de entrada:** `index.html`, `src/main.tsx`, `src/App.tsx`, `vite.config.ts`.
- **Sistema de rutas:** no existe router; navegación por estado `screen` y `stage`.
- **Layouts compartidos:** `home-page`; `workspace` con sidebar, header, wizard y `document-shell`.
- **Componentes compartidos:** `Icon`, `Button`, `Field`, `MarkdownEditor`, `Status`, `DocumentStatusSelect`, `Modal`, `Logo`, `Sidebar`, `AiDrawer`, `RenderedMarkdown`, `InlineMarkdown`.
- **Pantallas detectadas:** 4.
- **Rutas detectadas:** 0.
- **Transiciones detectadas:** 21 principales.

## 5. Inventario de pantallas detectadas

| `ANALISIS-PROTO` | Nombre | Ruta | Archivo principal | `PANTALLAS` correspondiente | `MAPA-NAVEGACION` correspondiente | Certeza |
|--------|--------|------|-------------------|------------------------|-----------------------|---------|
| `PANTALLA-PROTO-001` | Página principal de proyectos | `null` | `src/App.tsx` (`Home`) | P-01 | P-01 / Bienvenida | `confirmed_by_code` |
| `PANTALLA-PROTO-002` | Workspace — Comprender el negocio | `null` | `src/App.tsx` (`Workspace`, `stage 0`) | P-02 | P-02 / E1 | `confirmed_by_code` |
| `PANTALLA-PROTO-003` | Workspace — Lo que hará la aplicación | `null` | `src/App.tsx` (`Workspace`, `stage 1`) | P-03 | P-03 / E2 | `confirmed_by_code` |
| `PANTALLA-PROTO-004` | Workspace — Validar el comportamiento | `null` | `src/App.tsx` (`Workspace`, `stage 2`) | P-04 | P-04 / E3 | `confirmed_by_code` |

> `P-05 Revisión final` no es una pantalla independiente en el prototipo: se implementa como `OVL-016` sobre el workspace.

## 6. Rutas y navegación

### Rutas confirmadas

No hay rutas URL. La aplicación no usa `window.location`, `history`, `BrowserRouter`, `HashRouter` ni configuración de rutas.

### Transiciones principales

| Origen | Disparador | Tipo | Destino | Condición | Fuente | Estado |
|--------|------------|------|---------|-----------|--------|--------|
| `PANTALLA-PROTO-001` | Nuevo proyecto | apertura de modal | `OVL-001` | — | `src/App.tsx:564`, `3912` | `confirmed_by_code` |
| `OVL-001` | Continuar | avance de paso | `OVL-002` | Nombre no vacío | `src/App.tsx:3929-3937` | `confirmed_by_code` |
| `OVL-002` | Analizar idea | avance de paso | `OVL-003` | Idea no vacía | `src/App.tsx:3964-3972` | `confirmed_by_code` |
| `OVL-003` | Continuar | avance de paso | `OVL-004` | — | `src/App.tsx:3998-4017` | `confirmed_by_code` |
| `OVL-004` | Confirmar y crear proyecto | cambio de vista | `PANTALLA-PROTO-002` | — | `src/App.tsx:4046-4057` | `confirmed_by_code` |
| `PANTALLA-PROTO-001` | Abrir / tarjeta de proyecto | cambio de vista | `PANTALLA-PROTO-003` | Proyecto abierto | `src/App.tsx:580`, `625`, `3894-3904` | `confirmed_by_code` |
| `PANTALLA-PROTO-002` | Proyectos | cambio de vista | `PANTALLA-PROTO-001` | — | `src/App.tsx:3004-3007` | `confirmed_by_code` |
| `PANTALLA-PROTO-002` | Continuar | cambio de etapa | `PANTALLA-PROTO-003` | Documento aprobado | `src/App.tsx:2896-2898`, `3016-3020` | `confirmed_by_code` |
| `PANTALLA-PROTO-003` | Etapa anterior | cambio de etapa | `PANTALLA-PROTO-002` | — | `src/App.tsx:3004-3007` | `confirmed_by_code` |
| `PANTALLA-PROTO-003` | Continuar | apertura de modal | `OVL-010` | — | `src/App.tsx:2900-2903`, `3016-3020` | `confirmed_by_code` |
| `OVL-010` | Continuar a la Etapa 3 | cambio de etapa | `PANTALLA-PROTO-004` | — | `src/App.tsx:3282-3299` | `confirmed_by_code` |
| `PANTALLA-PROTO-004` | Revisar preparación | apertura de modal | `OVL-016` | — | `src/App.tsx:2885-2888`, `3016-3020` | `confirmed_by_code` |
| `PANTALLA-PROTO-003` | Revisar preparación | apertura de modal | `OVL-016` | — | `src/App.tsx:2885-2888`, `3016-3020` | `confirmed_by_code` |
| Cualquier vista del workspace | Abrir asistente | drawer | `OVL-008` | — | `src/App.tsx:2957-2961` | `confirmed_by_code` |
| Cualquier vista del workspace | Historial | modal | `OVL-009` | — | `src/App.tsx:2949-2956` | `confirmed_by_code` |
| `PANTALLA-PROTO-003` | Ver requisitos | drawer | `OVL-011` | Funcionalidad existente | `src/App.tsx:1874-1892`, `3235-3262` | `confirmed_by_code` |
| `PANTALLA-PROTO-003` | Revisar alcance | modal | `OVL-012` | — | `src/App.tsx:1983-1984`, `3552-3561` | `confirmed_by_code` |
| `PANTALLA-PROTO-003` | Crear / editar entidad | modal | `OVL-013` | — | `src/App.tsx:1500-1510`, `3563-3778` | `confirmed_by_code` |
| `PANTALLA-PROTO-001` | Avatar de cuenta | modal | `OVL-005` | — | `src/App.tsx:546-551`, `4080-4117` | `confirmed_by_code` |
| Cualquier vista del workspace | Revisar ahora (toast) | cambio de etapa | `PANTALLA-PROTO-004` | Sin guardas | `src/App.tsx:3861-3876` | `confirmed_by_code` |

### Rutas inferidas o pendientes

No aplica: no hay rutas. La navegación por estado no genera URLs ni permite reanudar una sesión tras recargar.

## 7. Componentes compartidos

| Componente | Archivo | Pantallas que lo usan | Evidencia |
|------------|---------|-----------------------|-----------|
| `Icon` | `src/App.tsx:5-121` | Todas | Confirmado |
| `Button` | `src/App.tsx:123-151` | Todas | Confirmado |
| `Field` | `src/App.tsx:153-188` | Formularios y modales | Confirmado |
| `MarkdownEditor` | `src/App.tsx:190-277` | `PANTALLA-PROTO-002`, `PANTALLA-PROTO-003`, `PANTALLA-PROTO-004` | Confirmado |
| `Status` | `src/App.tsx:279-293` | `PANTALLA-PROTO-001`, `PANTALLA-PROTO-004` | Confirmado |
| `DocumentStatusSelect` | `src/App.tsx:294-331` | `PANTALLA-PROTO-002` | Confirmado |
| `Modal` | `src/App.tsx:465-502` | `PANTALLA-PROTO-001`, `PANTALLA-PROTO-003`, `PANTALLA-PROTO-004` | Confirmado |
| `Logo` | `src/App.tsx:444-463` | `PANTALLA-PROTO-001`, `PANTALLA-PROTO-002`–`PANTALLA-PROTO-004` | Confirmado |
| `Sidebar` | `src/App.tsx:850-892` | `PANTALLA-PROTO-002`–`PANTALLA-PROTO-004` | Confirmado |
| `AiDrawer` | `src/App.tsx:895-1102` | `PANTALLA-PROTO-002`–`PANTALLA-PROTO-004` | Confirmado |
| `RenderedMarkdown` | `src/App.tsx:1122-1167` | `PANTALLA-PROTO-002`, `PANTALLA-PROTO-003` | Confirmado |
| `InlineMarkdown` | `src/App.tsx:1103-1120` | `PANTALLA-PROTO-002`, `PANTALLA-PROTO-003` | Confirmado |

## 8. Reconciliación con MAPA-NAVEGACION

- **Mapa navegacional:** `MAPA-NAVEGACION-001`
- **Versión de referencia:** 1.0.0 (`map_status: proposed`)
- **Estado de reconciliación:** `completed` (comparación); `MAPA-NAVEGACION` aún no actualizado
- **Decisión global:** `update_nav` después de la aprobación de `ANALISIS-PROTO`

| Elemento | `MAPA-NAVEGACION` (diseño) | `ANALISIS-PROTO` (prototipo) | Estado | Decisión |
|----------|----------------|--------------------|--------|----------|
| P-01 / Bienvenida | Página principal | `PANTALLA-PROTO-001`; sin pantalla de bienvenida separada | `match` | `no_change` |
| P-02 / E1 | Workspace con popups O-05/O-09 | `PANTALLA-PROTO-002`; edición inline y estado del documento | `divergence` | `update_pant` |
| P-03 / E2 | Actores, funcionalidades, alcance, requisitos | `PANTALLA-PROTO-003` con actores, salud de requisitos, drawer y alcance | `match` | `no_change` |
| P-04 / E3 | Escenarios, reglas, especificaciones | `PANTALLA-PROTO-004` con secciones estáticas; sin formularios específicos | `divergence` | `update_pant` |
| P-05 / Revisión final | Pantalla o popup final | `OVL-016` modal; puede abrirse desde `PANTALLA-PROTO-003` | `divergence` | `update_pant` |
| O-01–O-04 | Flujo de proyecto nuevo | `OVL-001`–`OVL-004` | `match` | `no_change` |
| O-05 / O-09 | Popups de negocio/meta | Edición inline del documento | `divergence` | `update_pant` |
| O-06 / O-10 / O-11 | Actor / funcionalidad / requisito | `OVL-013` y `OVL-011` | `match` | `no_change` |
| O-07 / O-12 / O-13 | Regla / escenario / especificación | Sin formularios específicos | `design_missing` | `update_pant` |
| O-08 | Alcance MVP | `OVL-012` | `match` | `no_change` |
| O-14 | Revisión final | `OVL-016` | `match` | `no_change` |
| O-15 | Validación de etapa | `OVL-010` solo Etapa 2 | `divergence` | `update_pant` |
| O-16 | Cuenta | `OVL-005` | `match` | `no_change` |
| O-17 | Panel IA | `OVL-008` | `match` | `no_change` |
| O-18 | Historial desde panel IA | `OVL-009` desde header | `divergence` | `update_pant` |
| O-19 | Confirmación de descarte | No implementado | `design_missing` | `pending` |
| O-20 | Aviso de impacto | `OVL-017` toast genérico | `divergence` | `pending` |

## 9. Reconciliación con PANTALLAS

| Pantalla | `PANTALLAS` esperada | `ANALISIS-PROTO` observada | Estado | Decisión |
|----------|-----------------|------------------|--------|----------|
| P-01 | Página principal de proyectos | `PANTALLA-PROTO-001` | `match` | `no_change` |
| P-02 | Workspace — Comprender el negocio | `PANTALLA-PROTO-002` con edición inline | `divergence` | `update_pant` |
| P-03 | Workspace — Lo que hará la aplicación | `PANTALLA-PROTO-003` | `match` | `no_change` |
| P-04 | Workspace — Validar el comportamiento | `PANTALLA-PROTO-004` con secciones estáticas | `divergence` | `update_pant` |
| P-05 | Revisión final | `OVL-016` modal | `divergence` | `update_pant` |

## 10. Incertidumbres y limitaciones

1. No se ejecutó la aplicación ni se inspeccionó visualmente.
2. No hay router; recargar vuelve a `Home`.
3. El flujo de proyecto nuevo no persiste el proyecto en la lista.
4. El workspace usa el nombre fijo “Barbería”.
5. El proyecto inicial se llama “Ferretería” pero describe una barbería.
6. La Etapa 3 usa secciones estáticas sin formularios específicos.
7. La revisión final es un modal y puede abrirse desde la Etapa 2.
8. El toast de impacto puede saltar a la Etapa 3 sin guardas.
9. El asistente KOSMO es simulado.
10. No se verificó accesibilidad ni focus trap.
11. `index.html` es el shell, no una pantalla.
12. No se evaluó cobertura de historias ni MVP.

Detalle completo en `07-uncertainties.md`.

## 11. Impacto en etapas posteriores

| Artefacto | Impacto | Acción |
|-----------|---------|--------|
| `PANTALLAS-001` | P-02, P-04 y P-05 difieren en presentación y controles | `update_pant` propuesto; requiere aprobación |
| `MAPA-NAVEGACION-001` | `MAPA-NAVEGACION` sigue propuesto y sin rutas verificadas | `update_nav` con `source_context: prototype` |
| `PROTOTIPO-001` | Snapshot y estructura observada disponibles | Actualizar snapshot y observaciones |
| `PLAN-PRUEBA-001` | Cambian pantallas y transiciones respecto de lo previsto | `review_required` |
| `TAREA-PRUEBA-001`–`TAREA-PRUEBA-003` | Las tareas siguen siendo válidas, pero deben revisarse contra el prototipo real | `review_required` |
| `EVAL-HEURISTICA-NNN` | Debe esperar la aprobación de `ANALISIS-PROTO`/`MAPA-NAVEGACION` | `pending` |
| `INSTRUCCION-PROTO-002` / `CAMBIO-DISENO-003` | No se decide cambio de diseño en este paso | `pending` |

## 12. Confirmación

- [x] La fuente y el snapshot están identificados.
- [x] La carpeta `ANALISIS-PROTO-001/` contiene los ocho documentos y el JSON.
- [x] El JSON es válido.
- [x] El inventario distingue pantallas de archivos y componentes.
- [x] Las rutas y transiciones tienen evidencia y estado.
- [x] Los diagramas coinciden con las tablas.
- [x] Las incertidumbres están registradas.
- [x] La reconciliación con `MAPA-NAVEGACION` y `PANTALLAS` está documentada.
- [x] No se incluyeron casos de uso, tareas, pruebas ni recomendaciones.
- [ ] Aprobado por: pendiente de revisión humana

## Reglas

1. El análisis es de solo lectura; no modifica el código fuente.
2. No se inventan pantallas, rutas, componentes ni comportamientos.
3. `ANALISIS-PROTO` describe la estructura; no evalúa usabilidad.
4. `ANALISIS-PROTO` no sustituye `PANTALLAS`, `PROTOTIPO` ni una prueba con usuarios.
5. Un nuevo snapshot genera un nuevo `ANALISIS-PROTO`; no se sobrescribe el anterior.
6. `PANTALLA-PROTO-NNN` es local y debe mapearse a `PANTALLAS`/`MAPA-NAVEGACION`.
7. Las diferencias se registran y se deciden; no se corrigen en silencio.
8. La aprobación humana es obligatoria antes de actualizar `MAPA-NAVEGACION` o `PANTALLAS`.
9. `applied` no equivale a `verified`.
10. Si falta evidencia, se registra como incertidumbre.

## Relaciones

- Prototipo: `PROTOTIPO-001`
- Instrucción: `INSTRUCCION-PROTO-002`
- Pantallas: `PANTALLAS-001`
- Mapa navegacional: `MAPA-NAVEGACION-001`
- Cambio de diseño: `CAMBIO-DISENO-003` (pendiente de decisión)
- Iteración: `ITERACION-004`
- Snapshot: `SNAPSHOT-PROTO-20261026-024855`

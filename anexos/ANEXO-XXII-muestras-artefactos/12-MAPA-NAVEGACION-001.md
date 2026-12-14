---
artifact_id: "MAPA-NAVEGACION-001"
artifact_type: "navigation_map"
title: "Mapa navegacional — KOSMO (edición híbrida)"
version: "1.3.0"
status: draft
created_at: "2026-09-14T00:00:00Z"
created_by: "opencode"
updated_at: "2026-11-11T00:00:00Z"
evidence_origin: mixed
map_status: proposed
source_context: design
verified_against_prototype: false
source_snapshot: "SNAPSHOT-PROTO-20261026-024855"
design_mapping: "mapped"
design_coverage: "not_assessed"
related_prototype: "PROTOTIPO-001"
related_context: "ANALISIS-PROTO-001"
verified_routes: []
inferred_transitions: []
pending_transitions: ["P-00 → P-02", "P-02 → P-03", "P-03 → P-04", "P-04 → P-03", "P-03 → P-05", "P-05 → P-06", "P-06 → P-05"]
sources: ["JOURNEY-001", "STORY-MAP-001", "NECESIDAD-002", "PANTALLAS-001", "FUNDAMENTOS-001", "FUENTE-004", "FUENTE-006", "CAMBIO-DISENO-006"]
related_artifacts: ["JOURNEY-001", "STORY-MAP-001", "NECESIDAD-002", "PANTALLAS-001", "FUNDAMENTOS-001", "INSTRUCCION-PROTO-002", "INSTRUCCION-PROTO-003", "INSTRUCCION-PROTO-004", "PROTOTIPO-001", "ANALISIS-PROTO-001", "FUENTE-004", "FUENTE-006", "CAMBIO-DISENO-004", "CAMBIO-DISENO-005", "CAMBIO-DISENO-006", "PERSONA-001"]
tags: ["navegacion", "KOSMO", "capas", "acordeon", "vista-previa"]

approval:
  required: true
  status: pending
  reviewed_by: null
  reviewed_at: null
  comments: ""
  requested_changes: []

change_history:
  - version: "1.3.0"
    changed_at: "2026-11-11T00:00:00Z"
    changed_by: "opencode"
    change_description: "Se añade P-00 Captura de la Idea, se actualiza el flujo a P-00 → P-02 → P-03 ⇄ P-04 → P-05 Implementación → P-06 Vista previa, y se registra la spec como acordeón dentro de P-03. No se declara verificado."
    previous_status: "draft"
  - version: "1.2.0"
    changed_at: "2026-11-07T00:00:00Z"
    changed_by: "opencode"
    change_description: "Se ajusta el flujo propuesto: P-03 ⇄ P-04 para revisar módulos y aprobar funcionalidades; P-03 → P-05 solo cuando todos los módulos MVP están aprobados; P-05 → P-06. Se añade el caso de brief editado que marca módulos como Requiere revisión. No se declara verificado."
    previous_status: "draft"
  - version: "1.1.0"
    changed_at: "2026-11-05T00:00:00Z"
    changed_by: "opencode"
    change_description: "Se añade la transición propuesta P-02 → P-03 Roadmap → P-04 Detalle del módulo → P-05 Revisión final → P-06 Vista previa, derivada de FUENTE-006 y CAMBIO-DISENO-005. No se declara verificada."
    previous_status: "draft"
  - version: "1.0.0"
    changed_at: "2026-10-21T00:00:00Z"
    changed_by: "opencode"
    change_description: "Registro del estado propuesto y del procedimiento de verificación contra ANALISIS-PROTO-001."
    previous_status: "draft"
---

# MAPA-NAVEGACION-001 — Mapa navegacional de KOSMO

## Contrato (propuesta mínima registrada en `_contracts/identifiers.md` y `metadata-common.md`)

- **Prefijo:** `MAPA-NAVEGACION` · **Tipo:** `navigation_map` · **Ejemplo:** `MAPA-NAVEGACION-001` (sin otro significado en el proyecto).
- **Propósito:** conectar comportamiento de interfaz con artefactos DCU (necesidad → historia → requisito → ruta → pantalla → componente → prototipo → evaluación).
- **Alcance:** flujo 3 etapas + rutas transversales de edición. **Persona:** PERSONA-001. **Roles:** ciudadano desarrollador (único rol v0.1).
- **Punto de entrada:** P-01 Página principal de proyectos → Crear o continuar proyecto.
- **Versionado:** nueva versión por CAMBIO-DISENO aprobado; historial en `change_history`.

## Estado de verificación

- **Estado:** propuesto (`map_status: proposed`)
- **Origen:** diseño (`source_context: design`)
- **Prototipo relacionado:** `PROTOTIPO-001`
- **Contexto estructural:** `ANALISIS-PROTO-001` completado, pendiente de aprobación
- **Snapshot de fuente:** `SNAPSHOT-PROTO-20261026-024855`
- **Verificado contra prototipo:** no
- **Limitación:** las rutas descritas provienen de `PANTALLAS-001`, de `INSTRUCCION-PROTO-002` y de la propuesta `CAMBIO-DISENO-005`; no se ha confirmado que existan en el prototipo exportado. No usar este mapa para afirmar cobertura de rutas en evaluación.

## Diagrama (Mermaid — las tablas conservan el contrato)

```mermaid
flowchart TD
  WEL["P-01 Bienvenida"] --> HOME2["Crear o continuar proyecto"]
  HOME2 --> E1["Etapa 1: Comprender el negocio"]
  E1 --> IDEA["P-02 Expresar idea"]
  IDEA --> ACL["Aclarar información (1 pregunta/vez)"]
  ACL --> CONF["P-02 Confirmar idea"]
  CONF --> DEFN["P-02 Definir negocio"]
  DEFN --> RESN["P-02 Revisar resumen"]
  RESN --> E2["Etapa 2: Lo que hará la aplicación"]
  E2 --> ACT["Revisar actores y necesidades"]
  ACT --> FUNC["Definir funcionalidades"]
  FUNC --> ALC["Revisar alcance MVP"]
  ALC --> REQ["P-03 Revisar requisitos"]
  REQ --> E3["Etapa 3: Validar el comportamiento"]
  E3 --> ESC["Revisar escenarios"]
  ESC --> REG["Revisar reglas y excepciones"]
  REG --> SPEC["P-04 Revisar especificaciones"]
  SPEC --> REV["Revisión final: Confirmar preparación"]
  REV --> FUT["Resultado futuro: producto (NO ejecutable Sprint 1)"]
  subgraph EDIT["Rutas transversales (desde cualquier sección)"]
    EM["Edición manual"] --> CHAT["Chat contextual (simulado)"]
  end
  RESN -.-> EDIT
  REQ -.-> EDIT
  SPEC -.-> EDIT
  EDIT -.->|returns_to| RESN
  EDIT -.->|returns_to| REQ
  EDIT -.->|returns_to| SPEC
```

## Tabla de nodos

| Nodo | Pantalla | Etapa/Subpaso | Historia | Requisitos |
|------|------|---------------|----------|------------|
| Bienvenida | P-01 | Entrada | HISTORIA-001 | — |
| Expresar idea | P-02 | E1/Idea | HISTORIA-001, HISTORIA-016 | R-M1, R-A1 |
| Aclarar información | P-02 | E1/Aclaración | HISTORIA-003, HISTORIA-024 | R-A2, R-H3 |
| Confirmar idea | P-02 | E1/Confirmación | HISTORIA-002, HISTORIA-016, HISTORIA-018 | R-M1, R-H1 |
| Definir negocio | P-02 | E1/Negocio | HISTORIA-004, HISTORIA-005, HISTORIA-016 | R-M1 |
| Revisar resumen | P-02 | E1/Resumen | HISTORIA-006, HISTORIA-018, HISTORIA-022 | R-M1, R-H1 |
| Actores y necesidades | P-03 | E2/Actores | HISTORIA-007, HISTORIA-017 | R-A1 |
| Funcionalidades | P-03 | E2/Funcionalidades | HISTORIA-007, HISTORIA-008 | R-M1 |
| Alcance MVP | P-03 | E2/Alcance | HISTORIA-024, MVP | R-H3 |
| Revisar requisitos | P-03 | E2/Requisitos | HISTORIA-008, HISTORIA-009, HISTORIA-018–HISTORIA-022 | R-M1, R-I1, R-H2 |
| Escenarios | P-04 | E3/Escenarios | HISTORIA-010 | R-M1 |
| Reglas y excepciones | P-04 | E3/Reglas | HISTORIA-010, HISTORIA-017 | R-A1 |
| Especificaciones | P-04 | E3/Specs | HISTORIA-010, HISTORIA-020, HISTORIA-021 | R-I1 |
| Revisión final | P-04 | E3/Revisión | HISTORIA-006, HISTORIA-023 | R-H2 |
| Chat contextual | Panel | Transversal | HISTORIA-017, HISTORIA-018 | R-A1–R-A7 |
| Vista previa cambio | Panel | Transversal | HISTORIA-018, HISTORIA-019 | R-H1 |
| Análisis de impacto | Panel | Transversal | HISTORIA-020, HISTORIA-021 | R-I1–R-I4 |
| Historial | Panel/vista | Transversal | HISTORIA-023 | R-H1–R-H4 |

## Tabla de transiciones (principal + retornos)

| Origen | Acción | Destino | Condición | Historia |
|--------|--------|---------|-----------|----------|
| Bienvenida | Empezar | Expresar idea | — | HISTORIA-001 |
| Expresar idea | Ayúdame a completar | Aclarar (pregunta n) | Ambigüedad o petición | HISTORIA-003 |
| Aclarar | Responder / No lo sé / Pendiente | Siguiente pregunta o Confirmar | Todas o diferibles | HISTORIA-003, HISTORIA-024 |
| Confirmar idea | Esto está correcto | Definir negocio | Confirmación | HISTORIA-002 |
| Confirmar idea | Necesito corregir | Edición (manual/chat) | — | HISTORIA-016, HISTORIA-017 |
| Revisar requisitos | Consultar origen | Campo fuente | Trazabilidad | HISTORIA-019 |
| Campo fuente | Guardar | Impacto + retorno | Aprobación | HISTORIA-020–HISTORIA-022 |
| Especificaciones | Revisar y confirmar | Preparar implementación | Aprobación final | HISTORIA-010 |
| Cualquier sección | Editar | Guardar/cancelar → impacto → retorno | Registro | HISTORIA-016, HISTORIA-022 |
| Cualquier sección | Chat | Propuesta → aplicar/editar/cancelar → impacto → retorno | Aprobación | HISTORIA-017, HISTORIA-018 |

## Caminos alternativos, vacíos, errores, cancelación, persistencia

- **Edición manual:** sección → Editar → modificar → Guardar/cancelar → registrar → impacto potencial → revisar ahora/después → regresar al origen.
- **Edición asistida:** sección → chat → expresar cambio → localizar origen → valor actual vs propuesta → aplicar/editar/cancelar → registrar → impacto → derivados → regresar.
- **Desde derivado:** requisito/spec incorrecta → origen → corregir → guardar → derivados afectados → revisar → volver.
- **No disponible:** No lo sé → pendiente → ¿bloqueante? → continuar si no crítica → recordar antes de aprobación final.
- **Vacío:** sección sin contenido → estado Por revisar + guía. **Error:** guardar sin cambios → mensaje. **Cancelación:** descarta borrador, conserva anterior. **Persistencia:** C-009.

## Matriz rol–pantalla

| Rol | Pantallas |
|-----|---------|
| Ciudadano desarrollador | Todas (único rol v0.1; actores múltiples solo como contenido del negocio) |

## Trazabilidad nodo–historia–requisito–pantalla

Ver tablas de nodos y requisitos (`06-iteracion/requisitos-edicion-hibrida.md`): cada requisito traza a necesidad, historia, journey (fase/camino), escenario, componente y pantalla.

## Estados y errores (capa visible — §10 del encargo)

| Visible | Significado | Tokens |
|---------|-------------|--------|
| Por revisar | Requiere atención/confirmación | `status.review` (ámbar) |
| Confirmado | Usuario aceptó | `status.confirmed` (verde) |
| Modificado | Cambió desde confirmación | `status.modified` (azul) |

Propuesta IA: borde amarillo + texto pequeño. `rejected`/`superseded` solo en historial. Internos (`draft`, `proposed`, `approved`, `needs_review`, `pending_verification`) intactos.

## Criterios de cobertura

- [ ] Todo nodo traza a ≥1 historia y ≥1 requisito
- [ ] Toda historia HISTORIA-016–024 tiene ruta
- [ ] Todo retorno (`returns_to`) tiene destino
- [ ] 3 estados visibles como máximo por elemento

## Criterios de aceptación

1. El mapa representa ciclos, no solo camino adelante. 2. Incluye edición manual y asistida. 3. Incluye retorno, impacto e historial. 4. Producto como futuro, no ejecutable.

## Actualización propuesta 2026-11-07 — brief, roadmap, módulos y vista previa

> **Estado:** propuesta histórica. Deriva de `FUENTE-004`, `FUENTE-006`, `CAMBIO-DISENO-004` y `CAMBIO-DISENO-005`. **La actualización del 2026-11-11 la reemplaza.** No se declara cobertura de rutas.

### Diagrama propuesto

```mermaid
flowchart LR
  P01["P-01 Proyectos"] --> P02["P-02 Comprender el negocio"]
  P02 --> P03["P-03 Roadmap de módulos"]
  P03 --> P04["P-04 Detalle del módulo"]
  P04 -->|guardar / volver| P03
  P03 -->|todos los módulos MVP aprobados| P05["P-05 Revisión final"]
  P05 --> P06["P-06 Vista previa de implementación"]
  P03 -->|returns_to| P02
  P05 -->|returns_to| P03
  P05 -->|returns_to| P04
  P06 -->|returns_to| P05
  P02 -.->|brief editado| P03
```

### Nodos propuestos

| Nodo | Pantalla | Etapa/Subpaso | Historia | Requisitos |
|------|----------|---------------|----------|------------|
| Comprender el negocio | P-02 | E1/Brief | HISTORIA-001–HISTORIA-006, HISTORIA-016–HISTORIA-024 | R-M1, R-H1 |
| Roadmap de módulos | P-03 | E2/Roadmap | HISTORIA-007–HISTORIA-009, HISTORIA-024 | R-M1, R-H3 |
| Detalle del módulo | P-04 | E3/Módulo | HISTORIA-007–HISTORIA-010, HISTORIA-020–HISTORIA-023 | R-I1, R-H2 |
| Revisión final | P-05 (overlay) | E3/Revisión | HISTORIA-006, HISTORIA-010, HISTORIA-023 | R-H2 |
| Vista previa de implementación | P-06 | Post-revisión/Preview | HISTORIA-012–HISTORIA-013 | R-M1 |

### Transiciones propuestas

| Origen | Acción | Destino | Condición | Historia |
|--------|--------|---------|-----------|----------|
| Comprender el negocio | Aprobar y continuar | Roadmap de módulos | Brief aprobado y 6/6 bloques mínimos completos | HISTORIA-006 |
| Roadmap de módulos | Abrir módulo | Detalle del módulo | Módulo seleccionado | HISTORIA-007–HISTORIA-009 |
| Detalle del módulo | Guardar / volver | Roadmap de módulos | Estado del módulo actualizado | HISTORIA-010, HISTORIA-022 |
| Detalle del módulo | Aprobar funcionalidad | Detalle del módulo | Sin pendientes críticos | HISTORIA-010 |
| Roadmap de módulos | Revisar y continuar | Revisión final | Todos los módulos MVP aprobados y sin pendientes críticos | HISTORIA-010, HISTORIA-023 |
| Revisión final | Ver vista previa | Vista previa de implementación | Todos los módulos MVP aprobados | HISTORIA-012–HISTORIA-013 |
| Revisión final | Volver a revisar | Roadmap o módulo de origen | — | HISTORIA-022 |
| Vista previa | Volver | Revisión final | — | HISTORIA-013 |
| Comprender el negocio | Editar brief aprobado | Roadmap de módulos | Brief vuelve a En revisión; módulos afectados a Requiere revisión | HISTORIA-019–HISTORIA-022 |

### Límites de la propuesta

- El brief de P-02 tiene 6 bloques mínimos, 2 recomendados y 1 opcional; su aprobación es la compuerta a P-03.
- El roadmap es una pantalla propia, no una pestaña de P-02.
- Las dependencias se leen entre módulos/specs, no entre tareas.
- P-03 es un hub de revisión y P-04 el detalle; el retorno es P-04 → P-03, no P-04 → P-05 directo.
- La vista previa no incluye despliegue ni edición de tareas.
- Las rutas siguen en estado `proposed`; no se declaran verificadas.
- No hay una historia explícita para el roadmap de módulos: la reutilización de HISTORIA-007–HISTORIA-009 y HISTORIA-024 para P-03, y de HISTORIA-020–HISTORIA-023 para P-04, es un mapeo propuesto, no validado.
- `ANALISIS-PROTO-001` está completo, pero no aprobado; `MAPA-NAVEGACION-001` sigue propuesto.
- P-02 transforma las 13 secciones actuales en 9 bloques y un panel de preguntas abiertas; no borra contenido.
- P-03 y P-04 transforman el contenido de las etapas actuales; no son pantallas vacías ni implican borrar actores, funcionalidades, alcance, requisitos, escenarios, reglas o especificaciones.
- P-05 sigue siendo un overlay/modal, no una cuarta etapa del wizard; P-06 es una pantalla posterior.
- La navegación es por estado, sin rutas URL; las transiciones siguen `pending`.

## Verificación contra prototipo

`ANALISIS-PROTO-001` está completo y pendiente de aprobación. Al aprobar el análisis estructural:

1. Mapear cada `PANTALLA-PROTO-NNN` a su nodo y a `PANTALLAS-NNN`.
2. Registrar rutas verificadas, inferidas y pendientes.
3. Clasificar diferencias como `match`, `prototype_addition`, `design_missing`, `divergence` o `unverifiable`.
4. Decidir `no_change`, `update_nav`, `update_pant`, `dchg` o `pending`.
5. Cambiar `map_status` a `verified` solo después de la reconciliación y aprobación humana.

| Ruta | Nodo de origen | Nodo de destino | Evidencia (`ANALISIS-PROTO`) | Estado |
|------|----------------|-----------------|--------------------|--------|
| [Pendiente] | — | — | `ANALISIS-PROTO-001` | pending |

## Actualización propuesta 2026-11-11 — P-00, capas, acordeón e implementación

> **Estado:** propuesta de diseño derivada de `CAMBIO-DISENO-006`. Prevalece sobre la actualización del 2026-11-07. No verificada contra prototipo.

### Diagrama consolidado

```mermaid
flowchart LR
  P01["P-01 Proyectos"] --> P00["P-00 Captura de la Idea"]
  P00 --> P02["P-02 Brief de Negocio (WYSIWYG)"]
  P02 --> P03["P-03 Roadmap por capas"]
  P03 -->|expandir tarjeta| P04["P-04 Spec en acordeón"]
  P04 -->|guardar / cerrar| P03
  P03 -->|todas las specs aprobadas| P05["P-05 Implementación"]
  P05 -->|ver vista previa| P06["P-06 Vista previa"]
  P06 -->|volver| P05
  P02 -.->|brief editado| P03
```

### Nodos consolidados

| Nodo | Pantalla | Etapa/Subpaso | Historia | Requisitos |
|------|----------|---------------|----------|------------|
| Captura de la Idea | P-00 | Entrada | HISTORIA-025–HISTORIA-027 | R-M1 |
| Brief de Negocio | P-02 | E1/Brief WYSIWYG | HISTORIA-001–HISTORIA-006, HISTORIA-016–HISTORIA-024, HISTORIA-028–HISTORIA-031 | R-M1, R-H1 |
| Roadmap por capas | P-03 | E2/Roadmap | HISTORIA-032–HISTORIA-034 | R-M1, R-H3 |
| Spec en acordeón | P-04 | E2/Expandida | HISTORIA-035–HISTORIA-038 | R-I1, R-H2 |
| Implementación | P-05 | E3/Implementación | HISTORIA-039 | R-H2 |
| Vista previa | P-06 | E3/Preview | HISTORIA-040, HISTORIA-013 | R-M1 |

### Transiciones consolidadas

| Origen | Acción | Destino | Condición | Historia |
|--------|--------|---------|-----------|----------|
| P-00 | Empezar con IA / Escribir sin IA | P-02 | Idea escrita o elección manual | HISTORIA-025–HISTORIA-027 |
| P-02 | Continuar | P-03 | 6 bloques + ≥2 incluidos + ≥1 excluido | HISTORIA-030 |
| P-03 | Expandir tarjeta | P-04 (acordeón) | Roadmap aprobado y tarjeta disponible | HISTORIA-034–HISTORIA-035 |
| P-04 | Guardar y Aprobar | P-03 (contraída) | Sin pendientes críticos | HISTORIA-038 |
| P-04 | Cerrar | P-03 | Conserva estado | HISTORIA-035 |
| P-03 | Continuar a implementación | P-05 | Todas las specs del alcance aprobadas | HISTORIA-038–HISTORIA-039 |
| P-05 | Ver vista previa | P-06 | Tareas del módulo completadas | HISTORIA-039–HISTORIA-040 |
| P-06 | Volver | P-05 | Conserva estado | HISTORIA-040 |
| P-02 | Editar brief aprobado | P-03 | Brief a En revisión; specs afectadas a Requiere revisión | HISTORIA-028–HISTORIA-031 |

### Reglas de navegación

- P-04 no tiene ruta propia: es un estado expandido de P-03.
- P-05 no es overlay de revisión: es Implementación.
- P-06 no muestra código, URL ni despliegue.
- El flujo no crea una matriz global; la trazabilidad es contextual por etapa.
- Las tarjetas bloqueadas no navegan.
- El brief editado no borra specs; las marca para revisión.

### Límites

- No hay evidencia de uso del flujo P-00–P-06.
- Las rutas siguen `proposed`; no se declaran verificadas.
- `PROTOTIPO-002` y `ANALISIS-PROTO-002` no existen.
- La barbería es un dominio de ejemplo; no cambia el alcance de KOSMO.

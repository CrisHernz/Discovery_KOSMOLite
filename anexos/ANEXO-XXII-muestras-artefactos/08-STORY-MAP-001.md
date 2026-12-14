---
artifact_id: "STORY-MAP-001"
artifact_type: "story_map"
title: "Story Map — KOSMO (Ciudadano desarrollador)"
version: "0.3.0"
status: draft
created_at: "2026-09-08T00:00:00Z"
created_by: "opencode"
updated_at: "2026-11-11T00:00:00Z"
evidence_origin: mixed
sources: ["JOURNEY-001", "NECESIDAD-001", "INSIGHT-001", "NECESIDAD-002", "ENTREVISTA-002", "FUENTE-006"]
related_artifacts: ["JOURNEY-001", "PERSONA-001", "NECESIDAD-001", "INSIGHT-001", "NECESIDAD-002", "MAPA-NAVEGACION-001", "MVP", "PANTALLAS-001", "CAMBIO-DISENO-006"]
tags: ["story-map", "KOSMO", "features", "MVP", "dominio-ejemplo", "barberia"]

persona_id: "PERSONA-001"
journey_map_id: "JOURNEY-001"

approval:
  required: true
  status: pending
  reviewed_by: null
  reviewed_at: null
  comments: ""
  requested_changes: []

change_history:
  - version: "0.3.0"
    changed_at: "2026-11-11T00:00:00Z"
    changed_by: "opencode"
    change_description: "Se añade el backbone del flujo consolidado P-00–P-06, HISTORIA-025–HISTORIA-034 y un story map de ejemplo de barbería con HISTORIA-040–HISTORIA-046. Las historias de barbería son hipótesis, no evidencia."
    previous_status: "draft"
  - version: "0.2.0"
    changed_at: "2026-09-14T00:00:00Z"
    changed_by: "opencode"
    change_description: "Actividad 6 + HISTORIA-016–HISTORIA-024 (edición híbrida). Historias HISTORIA-001–HISTORIA-015 intactas, sin renumerar. Nuevas: no MVP, decisión PO pendiente."
    previous_status: "draft"
---

# STORY-MAP-001 — Story Map de KOSMO

## Metadata

| Campo | Valor |
|-------|-------|
| ID | STORY-MAP-001 |
| Persona | PERSONA-001 |
| Journey Map | JOURNEY-001 |
| Fuente | Hallazgos, necesidades, journey map |

## Backbone (Actividades)

Las actividades principales siguen el flujo del journey map:

```
[Capturar idea] → [Definir negocio] → [Definir usuario] → [Generar software] → [Obtener producto]
```

## Historias de usuario

> **Nota:** HISTORIA-001–HISTORIA-024 conservan su redacción original. La línea de corte MVP se actualizó el 2026-11-11: HISTORIA-012 (código) queda fuera del MVP actual y el alcance se formaliza en `MVP` v0.2.0 y en la sección de consolidación al final de este documento.

### Actividad 1: Capturar idea

| ID | Historia | Prioridad | MVP |
|----|----------|-----------|-----|
| HISTORIA-001 | Como ciudadano desarrollador, quiero describir mi idea en lenguaje natural para que KOSMO la entienda | Alta | ✅ |
| HISTORIA-002 | Como ciudadano desarrollador, quiero que KOSMO confirme que entendió mi idea para sentir confianza | Alta | ✅ |
| HISTORIA-003 | Como ciudadano desarrollador, quiero que KOSMO me haga preguntas solo cuando algo no queda claro para no sentirme interrumpido | Alta | ✅ |

### Actividad 2: Definir negocio

| ID | Historia | Prioridad | MVP |
|----|----------|-----------|-----|
| HISTORIA-004 | Como ciudadano desarrollador, quiero definir a quién va dirigido mi producto para que KOSMO lo tenga en cuenta | Alta | ✅ |
| HISTORIA-005 | Como ciudadano desarrollador, quiero definir qué problema resuelve mi producto para que KOSMO lo entienda | Alta | ✅ |
| HISTORIA-006 | Como ciudadano desarrollador, quiero que KOSMO me muestre un resumen de lo que entendió para poder corregir | Alta | ✅ |

### Actividad 3: Definir usuario

| ID | Historia | Prioridad | MVP |
|----|----------|-----------|-----|
| HISTORIA-007 | Como ciudadano desarrollador, quiero definir qué hará el usuario con mi producto para que KOSMO lo refleje | Media | ✅ |
| HISTORIA-008 | Como ciudadano desarrollador, quiero que KOSMO me muestre los requisitos de usuario para validarlos | Media | ✅ |
| HISTORIA-009 | Como ciudadano desarrollador, quiero corregir requisitos que no coinciden con mi idea | Media | ✅ |

### Actividad 4: Generar software

| ID | Historia | Prioridad | MVP |
|----|----------|-----------|-----|
| HISTORIA-010 | Como ciudadano desarrollador, quiero que KOSMO genere especificaciones técnicas a partir de mis requisitos | Media | ✅ |
| HISTORIA-011 | Como ciudadano desarrollador, quiero entender las especificaciones en lenguaje simple | Baja | ❌ |
| HISTORIA-012 | Como ciudadano desarrollador, quiero que KOSMO genere código funcional | Alta | ❌ (fuera del MVP actual) |

### Actividad 5: Obtener producto

| ID | Historia | Prioridad | MVP |
|----|----------|-----------|-----|
| HISTORIA-013 | Como ciudadano desarrollador, quiero ver una vista previa de mi producto funcional | Alta | ✅ |
| HISTORIA-014 | Como ciudadano desarrollador, quiero descargar o desplegar mi producto | Baja | ❌ |
| HISTORIA-015 | Como ciudadano desarrollador, quiero hacer cambios al producto generado | Baja | ❌ |

## Matriz de priorización

```
                    | Capturar | Negocio | Usuario | Software | Producto |
                    |----------|---------|---------|----------|----------|
Alta prioridad      | HISTORIA-001   | HISTORIA-004  | HISTORIA-007  | HISTORIA-010   | HISTORIA-013   |
                    | HISTORIA-002   | HISTORIA-005  | HISTORIA-008  | HISTORIA-012   |          |
                    | HISTORIA-003   | HISTORIA-006  | HISTORIA-009  |          |          |
Media prioridad     |          |         |         |          |          |
Baja prioridad      |          |         |         | HISTORIA-011   | HISTORIA-014   |
                    |          |         |         |          | HISTORIA-015   |
```

> **Nota de corte 2026-11-11:** la matriz conserva la priorización original; HISTORIA-012 (código) ya no está en el MVP actual. La línea de corte vigente está en `MVP` v0.2.0.

## Línea de corte MVP

Ver `MVP` para la definición del MVP.

## Actividad 6: Revisar y corregir (edición híbrida)

> Historias HISTORIA-001–HISTORIA-015 intactas y sin renumerar. Las nuevas NO son MVP; prioridad propuesta, decisión del PO pendiente. Trazan a NECESIDAD-002 y MAPA-NAVEGACION-001.

| ID | Historia | Prioridad propuesta | MVP | Necesidad | Journey |
|----|----------|---------------------|-----|-----------|---------|
| HISTORIA-016 | Como ciudadano desarrollador, quiero editar directamente una sección para corregir información sin abandonar la pantalla | Alta | ❌ (pendiente PO) | NECESIDAD-002 n.º 1 (respaldada) | Revisión F2–F5 |
| HISTORIA-017 | Como ciudadano desarrollador, quiero pedirle a KOSMO un cambio en lenguaje natural para no tener que localizar manualmente el campo | Media | ❌ (pendiente PO) | NECESIDAD-002 n.º 2 (hipótesis) | Camino asistido |
| HISTORIA-018 | Como ciudadano desarrollador, quiero ver el contenido actual y la propuesta antes de aplicar un cambio | Alta | ❌ (pendiente PO) | NECESIDAD-002 n.º 4 (respaldada) | Revisión F2–F5 |
| HISTORIA-019 | Como ciudadano desarrollador, quiero saber de dónde proviene una información para corregirla en su punto de origen | Media | ❌ (pendiente PO) | NECESIDAD-002 n.º 3 (diseño) | Corrección desde derivado |
| HISTORIA-020 | Como ciudadano desarrollador, quiero conocer qué requisitos o especificaciones pueden verse afectados por mi cambio | Media | ❌ (pendiente PO) | NECESIDAD-002 n.º 5 (producto) | Revisión F4–F5 |
| HISTORIA-021 | Como ciudadano desarrollador, quiero decidir qué cambios derivados se aplican para mantener el control | Media | ❌ (pendiente PO) | NECESIDAD-002 n.º 4 (respaldada) | Revisión F4–F5 |
| HISTORIA-022 | Como ciudadano desarrollador, quiero volver a la pantalla donde estaba después de corregir la fuente | Alta | ❌ (pendiente PO) | NECESIDAD-002 n.º 6 (diseño) | Retorno al origen |
| HISTORIA-023 | Como ciudadano desarrollador, quiero consultar el historial para saber qué cambió y quién lo cambió | Baja | ❌ (pendiente PO) | NECESIDAD-002 n.º 7 (producto) | Transversal |
| HISTORIA-024 | Como ciudadano desarrollador, quiero continuar con información pendiente cuando no sea crítica, para que KOSMO no bloquee innecesariamente el proceso | Media | ❌ (pendiente PO) | NECESIDAD-002 n.º 8 (producto) | Información no disponible |

Dependencias: HISTORIA-017→HISTORIA-018 (propuesta antes de aplicar); HISTORIA-019→HISTORIA-022 (origen antes de retorno); HISTORIA-020→HISTORIA-021 (impacto antes de decidir). Criterios de aceptación: los de HALLAZGO-001–HALLAZGO-007.

### Nota de alcance (revisión pedida por el encargo)

- Lenguaje simple (HISTORIA-011): se propone mover a candidato esencial MVP — decide el PO.
- Generación de código (HISTORIA-012): fuera del alcance Sprint 1 (preparar implementación ≠ generar código real) — decide el PO.

## Actualización 2026-11-11 — Backbone del flujo consolidado

> Historias nuevas de KOSMO. No renumeran HISTORIA-001–HISTORIA-024. Prioridad y MVP son propuestas de diseño, no validación con usuarios.

| Actividad | Paso | ID | Historia | Prioridad | MVP |
|-----------|------|----|----------|-----------|-----|
| Capturar idea | Escribir la idea | HISTORIA-025 | Como ciudadano desarrollador, quiero escribir mi idea en una caja de texto grande para no tener que pensar en títulos ni campos técnicos | Alta | Sí |
| Capturar idea | Pre-poblar el brief | HISTORIA-026 | Como ciudadano desarrollador, quiero que la IA analice mi idea y prepare un brief inicial para revisar en vez de empezar en blanco | Alta | Sí |
| Capturar idea | Revisar lo entendido | HISTORIA-027 | Como ciudadano desarrollador, quiero revisar y corregir lo que la IA entendió antes de continuar | Alta | Sí |
| Comprender negocio | Escribir en WYSIWYG | HISTORIA-028 | Como ciudadano desarrollador, quiero editar el brief como un documento para escribir con naturalidad | Alta | Sí |
| Comprender negocio | Recorrer 6 bloques | HISTORIA-029 | Como ciudadano desarrollador, quiero ver los 6 bloques del brief en una barra lateral para saber qué falta | Alta | Sí |
| Comprender negocio | Definir alcance | HISTORIA-030 | Como ciudadano desarrollador, quiero escribir cada funcionalidad incluida como una viñeta para que se convierta en una tarjeta del roadmap | Alta | Sí |
| Comprender negocio | Aceptar o deshacer IA | HISTORIA-031 | Como ciudadano desarrollador, quiero aceptar o deshacer una sugerencia de IA para mantener el control del texto | Alta | Sí |
| Planificar roadmap | Generar tarjetas | HISTORIA-032 | Como ciudadano desarrollador, quiero que cada funcionalidad incluida se convierta en una tarjeta del roadmap | Alta | Sí |
| Planificar roadmap | Ver capas y dependencias | HISTORIA-033 | Como ciudadano desarrollador, quiero ver los módulos por capas y sus dependencias para entender qué va primero | Alta | Sí |
| Planificar roadmap | Aprobar y desbloquear | HISTORIA-034 | Como ciudadano desarrollador, quiero aprobar el roadmap y desbloquear la primera capa para empezar a especificar | Alta | Sí |
| Especificar | Expandir spec | HISTORIA-035 | Como ciudadano desarrollador, quiero abrir una spec en la misma pantalla para no perder el contexto del roadmap | Alta | Sí |
| Especificar | Trabajar con Job Stories | HISTORIA-036 | Como ciudadano desarrollador, quiero describir la spec con Job Stories y criterios en lenguaje natural para no aprender EARS | Alta | Sí |
| Especificar | Consultar EARS | HISTORIA-037 | Como ciudadano desarrollador, quiero ver la sintaxis EARS solo si la necesito para no cargar la interfaz | Media | Sí |
| Especificar | Aprobar spec | HISTORIA-038 | Como ciudadano desarrollador, quiero guardar y aprobar una spec para desbloquear la siguiente capa | Alta | Sí |
| Implementar | Ver tareas | HISTORIA-039 | Como ciudadano desarrollador, quiero ver las tareas y el progreso sin editarlas para saber cómo avanza la implementación | Alta | Sí |
| Previsualizar | Probar comportamiento | HISTORIA-040 | Como ciudadano desarrollador, quiero probar la vista previa de un módulo y sus validaciones para comprobar que refleja mi spec | Alta | Sí |

### Dependencias del flujo consolidado

- HISTORIA-026 → HISTORIA-027 → HISTORIA-028.
- HISTORIA-030 → HISTORIA-032 → HISTORIA-033 → HISTORIA-034.
- HISTORIA-034 → HISTORIA-035 → HISTORIA-038.
- HISTORIA-038 → HISTORIA-039 → HISTORIA-040.

### Línea MVP del flujo consolidado

Incluidas: HISTORIA-025–HISTORIA-040.
Excluidas de esta iteración: generación de código real, despliegue, edición de tareas, matriz global de trazabilidad.

## Dominio de ejemplo: story map de barbería

> **Estado:** hipótesis de dominio. No hay validación con administradores, barberos ni clientes. Estas historias ilustran el producto que el ciudadano desarrollador quiere crear; no son historias del MVP de KOSMO.

| Actividad | Paso | ID | Historia | Prioridad | Incluida en ejemplo |
|-----------|------|----|----------|-----------|---------------------|
| Registrar clientes | Alta de cliente | HISTORIA-041 | Como administrador, quiero registrar un cliente con nombre y teléfono para identificarlo | Alta | Sí |
| Registrar clientes | Validar duplicados | HISTORIA-045 | Como administrador, quiero que el teléfono sea obligatorio y no se duplique para evitar registros repetidos | Alta | Sí |
| Agendar citas | Elegir servicio y barbero | HISTORIA-042 | Como administrador, quiero agendar una cita con servicio, barbero y hora para evitar cruces | Alta | Sí |
| Agendar citas | Consultar agenda | HISTORIA-043 | Como barbero, quiero ver mi agenda del día para saber a quién atiendo | Alta | Sí |
| Agendar citas | Reservar y confirmar | HISTORIA-044 | Como cliente, quiero reservar una cita y recibir confirmación para saber cuándo ir | Media | Sí |
| Facturar | Generar factura | HISTORIA-046 | Como administrador, quiero generar una factura con los datos del cliente y el servicio | Media | Sí |
| Cerrar cita | Marcar completada | HISTORIA-047 | Como administrador, quiero marcar una cita como completada para mantener la agenda al día | Media | Sí |

### Dependencias del ejemplo

- HISTORIA-041 → HISTORIA-042.
- HISTORIA-042 → HISTORIA-043 / HISTORIA-044.
- HISTORIA-041 + HISTORIA-042 → HISTORIA-046.
- HISTORIA-042 → HISTORIA-047.

### Fuera del ejemplo

- Recordatorios por WhatsApp.
- Pagos en línea.
- Multi-sucursal.
- Fidelización.
- Despliegue real.

### Límites

- Las historias de barbería no tienen evidencia de usuario.
- No se añaden métricas, precios ni datos reales.
- El story map de barbería es un ejemplo de contenido para el prototipo, no un cambio del alcance de KOSMO.

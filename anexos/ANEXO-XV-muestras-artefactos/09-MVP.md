---
artifact_id: "MVP"
artifact_type: "release"
title: "MVP — KOSMO (vista previa)"
version: "0.2.0"
status: draft
created_at: "2026-09-08T00:00:00Z"
created_by: "opencode"
updated_at: "2026-11-11T00:00:00Z"
evidence_origin: mixed
sources: ["STORY-MAP-001", "NECESIDAD-001", "INSIGHT-001", "ENTREVISTA-002", "FUENTE-006"]
related_artifacts: ["STORY-MAP-001", "JOURNEY-001", "PERSONA-001", "NECESIDAD-001", "PANTALLAS-001", "MAPA-NAVEGACION-001", "CAMBIO-DISENO-006"]
tags: ["MVP", "release", "KOSMO", "vista-previa", "sin-despliegue"]

story_map_id: "STORY-MAP-001"

approval:
  required: true
  status: pending
  reviewed_by: null
  reviewed_at: null
  comments: ""
  requested_changes: []

change_history:
  - version: "0.2.0"
    changed_at: "2026-11-11T00:00:00Z"
    changed_by: "opencode"
    change_description: "Se alinea el MVP con el flujo consolidado P-00–P-06: brief WYSIWYG, roadmap por capas, spec en acordeón y vista previa interactiva. Se excluye la generación de código real y el despliegue. El dominio de barbería es un ejemplo."
    previous_status: "draft"
---

# MVP — MVP de KOSMO

## Metadata

| Campo | Valor |
|-------|-------|
| ID | MVP |
| Nombre | KOSMO (vista previa) |
| Story Map | STORY-MAP-001 |
| Objetivo | Permitir a un ciudadano desarrollador convertir una idea en un producto validable en vista previa, sin código ni despliegue |

## Objetivo del MVP

Que un ciudadano desarrollador pueda:
1. Describir su idea en una caja de texto, sin formulario técnico.
2. Revisar un brief WYSIWYG de 6 bloques pre-poblado por IA.
3. Convertir el alcance incluido en un roadmap de módulos por capas.
4. Especificar cada módulo con Job Stories, criterios y EARS plegado.
5. Ver tareas de implementación y una vista previa interactiva por módulo.

**Resultado del MVP:** una idea convertida en un producto **validable en vista previa**, no en código real ni en un despliegue. El ciudadano puede comprobar comportamiento y validaciones antes de una etapa posterior de construcción.

## Historias incluidas en el MVP

### Capturar idea
- ✅ HISTORIA-001: Describir idea en lenguaje natural
- ✅ HISTORIA-002: Confirmación de idea entendida
- ✅ HISTORIA-003: Preguntas solo cuando es ambiguo
- ✅ HISTORIA-025: Escribir la idea en una caja de texto
- ✅ HISTORIA-026: Pre-poblar el brief con IA
- ✅ HISTORIA-027: Revisar y corregir lo entendido

### Comprender el negocio
- ✅ HISTORIA-004: Definir público objetivo
- ✅ HISTORIA-005: Definir problema que resuelve
- ✅ HISTORIA-006: Resumen de lo entendido para validación
- ✅ HISTORIA-028: Editar el brief en WYSIWYG
- ✅ HISTORIA-029: Recorrer los 6 bloques
- ✅ HISTORIA-030: Definir alcance incluido/excluido/futuro
- ✅ HISTORIA-031: Aceptar o deshacer sugerencias de IA

### Planificar el roadmap
- ✅ HISTORIA-032: Generar tarjetas desde el alcance incluido
- ✅ HISTORIA-033: Ver capas, dependencias y candados
- ✅ HISTORIA-034: Aprobar el roadmap y desbloquear la Capa 1

### Especificar
- ✅ HISTORIA-007: Definir qué hará el usuario
- ✅ HISTORIA-008: Visualizar requisitos de usuario
- ✅ HISTORIA-009: Corregir requisitos
- ✅ HISTORIA-010: Generar especificaciones técnicas
- ✅ HISTORIA-035: Expandir la spec en acordeón
- ✅ HISTORIA-036: Trabajar con Job Stories y criterios
- ✅ HISTORIA-037: Consultar EARS plegado
- ✅ HISTORIA-038: Aprobar la spec y desbloquear la siguiente capa

### Implementar y previsualizar
- ✅ HISTORIA-039: Ver tareas y progreso de solo lectura
- ✅ HISTORIA-040: Probar la vista previa y sus validaciones
- ❌ HISTORIA-011: Explicación en lenguaje simple (fuera de MVP)
- ❌ HISTORIA-012: Generar código funcional (fuera de MVP actual)
- ❌ HISTORIA-014: Descarga/despliegue (fuera de MVP)
- ❌ HISTORIA-015: Cambios al producto (fuera de MVP)

## Funcionalidades del MVP

| # | Funcionalidad | Historia | Descripción |
|---|--------------|----------|-------------|
| F1 | Captura de idea | HISTORIA-025 | Caja de texto grande, sin título ni formulario |
| F2 | Pre-poblado con IA | HISTORIA-026 | La IA analiza la idea y prepara el brief |
| F3 | Revisión de lo entendido | HISTORIA-027, HISTORIA-002 | El ciudadano confirma o corrige |
| F4 | Brief WYSIWYG | HISTORIA-028 | Editor de documento con barra lateral |
| F5 | Seis bloques | HISTORIA-029 | Visión, Problema, Actores, Propuesta, Reglas y Alcance |
| F6 | Alcance parseable | HISTORIA-030 | Viñetas de Incluido / Excluido / Futuro potencial |
| F7 | Copiloto con control | HISTORIA-031 | Sugerencias con aceptar, editar y deshacer |
| F8 | Generación del roadmap | HISTORIA-032 | Una tarjeta por ítem incluido |
| F9 | Capas y dependencias | HISTORIA-033 | Cimientos, Operación, Resultados; candados |
| F10 | Aprobación del roadmap | HISTORIA-034 | Desbloquea la Capa 1 |
| F11 | Spec en acordeón | HISTORIA-035 | La tarjeta se expande en P-03 |
| F12 | Job Stories y criterios | HISTORIA-036 | Capa visible en lenguaje natural |
| F13 | EARS plegado | HISTORIA-037 | “Ver sintaxis técnica” |
| F14 | Aprobación de spec | HISTORIA-038 | Desbloquea la siguiente capa |
| F15 | Implementación | HISTORIA-039 | Tareas y progreso de solo lectura |
| F16 | Vista previa | HISTORIA-040, HISTORIA-013 | Simulación interactiva por módulo |

## Criterios de aceptación del MVP

1. El usuario describe su idea en una sola caja de texto, sin título obligatorio.
2. La IA pre-puebla el brief y el usuario puede revisar, corregir y deshacer.
3. El brief se percibe como WYSIWYG con 6 bloques, no como formulario.
4. La compuerta exige 6 bloques con contenido, ≥2 ítems incluidos y ≥1 excluido.
5. El roadmap genera una tarjeta por ítem incluido y muestra capas/dependencias.
6. Las tarjetas bloqueadas no se abren hasta aprobar el roadmap o la spec anterior.
7. La spec se expande en acordeón; Job Stories y criterios son la capa visible.
8. EARS está plegado en “Ver sintaxis técnica”.
9. Aprobar una spec contrae la tarjeta y desbloquea la siguiente capa.
10. P-05 muestra tareas y progreso de solo lectura.
11. P-06 permite probar el comportamiento y al menos una validación.
12. No se genera código real ni se despliega en este MVP.

## Fuera de MVP (v0.2+)

- Generación de código real (HISTORIA-012; antes incluida, ahora excluida del MVP actual).
- Descarga o despliegue del producto (HISTORIA-014).
- Cambios al producto generado (HISTORIA-015).
- Explicación en lenguaje simple de especificaciones (HISTORIA-011).
- Edición manual de tareas de implementación.
- Matriz global de trazabilidad; se usa trazabilidad contextual por etapa.
- Integración con herramientas externas.
- Soporte para múltiples lenguajes de programación.
- Historial de versiones.
- Recordatorios por WhatsApp, pagos en línea, multi-sucursal y fidelización del ejemplo de barbería.

## Limitaciones conocidas

1. Basado en un solo participante (el PO); `ENTREVISTA-002` añade validación, no representatividad.
2. El PO tiene nivel técnico alto — puede no ser representativo del citizen developer.
3. Se requiere validación con ciudadanos desarrolladores de menor nivel técnico.
4. El MVP ya no incluye generación de código ni despliegue; la vista previa no es un producto real.
5. La compuerta 2+1, las capas y el acordeón son propuestas de diseño, no validadas con usuarios.
6. Q-SDD-04 se resuelve por decisión de diseño (EARS plegado), no por validación con el PO.
7. Q-SDD-08 se resuelve como trazabilidad contextual por etapa, no como matriz global validada.
8. Los perfiles y funcionalidades de barbería son hipótesis de dominio, no evidencia.

## Dominio de ejemplo: barbería

El MVP de KOSMO se ilustra con una app de barbería, pero el producto que se valida es KOSMO. El ejemplo incluye:

- registrar clientes con teléfono obligatorio y sin duplicados;
- agendar citas con servicio, barbero y hora;
- consultar la agenda del barbero;
- reservar y confirmar una cita;
- generar una factura;
- marcar una cita como completada.

**No incluye:** WhatsApp, pagos en línea, multi-sucursal, fidelización ni despliegue. Estas funcionalidades son contenido de ejemplo; no amplían el MVP de KOSMO.

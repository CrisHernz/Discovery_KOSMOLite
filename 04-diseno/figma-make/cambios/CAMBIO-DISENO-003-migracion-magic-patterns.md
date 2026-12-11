---
artifact_id: "CAMBIO-DISENO-003"
artifact_type: "design_change"
title: "Migración del prototipo a Magic Patterns"
version: "0.1.0"
status: draft
change_status: proposed
target_tool: "magic_patterns"

source_request: "Al final voy a ocupar el Magic Patterns, no el Figma Make porque tiene una mejor comprensión y está más centrado en el desarrollo de prototipos. Quiero seguir trabajando sobre el prototipo y tener constancia de los cambios."
source_artifacts: ["PANTALLAS-001", "FUNDAMENTOS-001"]
source_evidence: ["Solicitud del PO registrada el 2026-10-20"]
source_screens: ["PANTALLAS-001"]

target_prototype:
  prototype_id: "PROTOTIPO-001"
  prototype_version: "0.1.0"
  external_reference: "[Pendiente — enlace de Magic Patterns]"

change_scope:
  type: specific
  affected_artifacts: ["INSTRUCCION-PROTO-002"]
  affected_screens: []

preserve:
  artifacts: ["FUNDAMENTOS-001", "PANTALLAS-001", "MAPA-NAVEGACION-001"]
  screens: ["P-01", "P-02", "P-03", "P-04", "P-05"]
  behaviors: ["Navegación del workspace", "Wizard de tres etapas", "Popups de definición", "Panel de IA inferior", "Estados de confirmación y validación"]

requested_changes:
  - "Migrar la instrucción vigente a Magic Patterns sin rediseñar el prototipo"
  - "Preparar el prototipo para recibir refinamientos incrementales por texto"
prohibited_changes:
  - "No rediseñar pantallas ni cambiar el sistema visual"
  - "No reconstruir el prototipo desde cero"
  - "No modificar contenido, flujos o estados no solicitados"
verification_criteria:
  - "El prompt está listo para pegar en Magic Patterns"
  - "El prompt conserva las cinco pantallas y los veinte overlays"
  - "El prompt no contiene IDs internos"
  - "El prompt no solicita reconstrucción ni rediseño"

approval:
  required: true
  status: pending
  reviewed_by: null
  reviewed_at: null
  comments: ""
  requested_changes: []

change_history: []
---

# Cambio de diseño — Migración del prototipo a Magic Patterns

## 1. Origen del cambio

- **Fuente:** Solicitud del PO
- **Referencia:** Conversación de diseño del 2026-10-20
- **Motivo:** Magic Patterns ofrece mejor comprensión del prototipo y está más centrado en su construcción.

## 2. Problema o solicitud

**Solicitud original del usuario:**

```text
Al final voy a ocupar el Magic Patterns, no el Figma Make porque tiene una mejor comprensión y está más centrado en el desarrollo de prototipos. Quiero seguir trabajando sobre el prototipo y tener constancia de los cambios.
```

**Interpretación normalizada:**

Se migra la instrucción de prototipado a Magic Patterns. El diseño aprobado se conserva y el prototipo queda preparado para futuras actualizaciones incrementales solicitadas por texto.

## 3. Evidencia

| Tipo | Fuente | Descripción |
|------|--------|-------------|
| Solicitud | PO | Decisión de usar Magic Patterns en lugar de Figma Make |
| Artefacto | INSTRUCCION-PROTO-002 | Instrucción de migración generada |
| Artefacto | PANTALLAS-001 | Pantallas que deben conservarse |

## 4. Justificación

La herramienta de prototipado cambia, pero el diseño no. La migración permite continuar el trabajo sin perder las decisiones ya documentadas y establece un flujo de refinamiento con registro de cambios.

## 5. Artefactos fuente

| Artefacto | ID | Relación |
|-----------|-----|----------|
| Instrucción de migración | `INSTRUCCION-PROTO-002` | Prompt generado para Magic Patterns |
| Pantallas | `PANTALLAS-001` | Diseño que se conserva |
| Fundamentos visuales | `FUNDAMENTOS-001` | Sistema visual que se conserva |

## 6. Artefacto prototipo objetivo

| Campo | Valor |
|-------|-------|
| **Prototipo** | `PROTOTIPO-001` |
| **Versión** | 0.1.0 |
| **Referencia externa** | Pendiente de Magic Patterns |

## 7. Alcance del cambio

- **Tipo:** específico.
- **Artefactos afectados:** `INSTRUCCION-PROTO-002` (se crea la instrucción de migración).
- **Pantallas afectadas:** ninguna; todas se preservan.
- **Comportamientos afectados:** ninguno; todos se preservan.

## 8. Elementos que deben preservarse

| Elemento | Razón |
|----------|-------|
| Las cinco pantallas y los veinte overlays | Son el diseño aprobado |
| Navegación y wizard de tres etapas | Definen el flujo principal |
| Popups, panel de IA y estados | Forman parte del comportamiento validado |
| Fundamentos visuales y accesibilidad | No cambia el sistema visual |

## 9. Cambios solicitados

| # | Cambio | Descripción | Prioridad |
|---|--------|-------------|-----------|
| 1 | Migración a Magic Patterns | Adaptar la instrucción vigente para continuar el prototipo en Magic Patterns | Alta |
| 2 | Preparación para refinamientos | Dejar el prototipo listo para actualizaciones incrementales por texto | Alta |

## 10. Acciones prohibidas

| # | Acción prohibida | Razón |
|---|------------------|-------|
| 1 | Rediseñar pantallas | El cambio es de herramienta, no de diseño |
| 2 | Reconstruir el prototipo | Se conserva la versión existente |
| 3 | Cambiar contenido o flujos | No fueron solicitados |
| 4 | Introducir nuevas funcionalidades | Fuera de alcance |

## 11. Criterios de verificación

| # | Criterio | Verificado |
|---|----------|------------|
| 1 | El prompt está listo para Magic Patterns | [ ] |
| 2 | Conserva las cinco pantallas y los veinte overlays | [ ] |
| 3 | No contiene IDs internos | [ ] |
| 4 | No solicita reconstrucción ni rediseño | [ ] |

## 12. Análisis de impacto

| Artefacto | Impacto |
|-----------|---------|
| `FUNDAMENTOS-001` | Preservado |
| `PANTALLAS-001` | Preservado |
| `MAPA-NAVEGACION-001` | Preservado |
| `INSTRUCCION-PROTO-002` | Creado para la migración |
| `PROTOTIPO-001` | Pendiente de actualización de referencia externa |
| `PLAN-PRUEBA-001` | Sin cambios |
| `ITERACION-004` | Relacionado; no se cierra por este cambio |

## 13. Versionado

| Campo | Valor |
|-------|-------|
| **Instrucción anterior** | No aplica (artefacto retirado) |
| **Instrucción nueva** | `INSTRUCCION-PROTO-002` v1.0.0 |
| **Prototipo anterior** | `PROTOTIPO-001` v0.1.0 |
| **Prototipo objetivo** | `PROTOTIPO-001` v0.1.0 (misma versión de diseño) |

## 14. Instrucción generada

| Campo | Valor |
|-------|-------|
| **ID de instrucción** | `INSTRUCCION-PROTO-002` |
| **Operación** | `update` |
| **Herramienta** | Magic Patterns |
| **Supersedes** | No aplica |

## 15. Resultado esperado

Magic Patterns continúa el prototipo existente con el diseño aprobado y queda preparado para recibir refinamientos incrementales.

## 16. Resultado observado

Pendiente de ejecución manual.

## 17. Verificación pendiente

- [ ] Instrucción revisada y aprobada
- [ ] Prompt copiado a Magic Patterns
- [ ] Prototipo generado o actualizado en Magic Patterns
- [ ] Referencia externa registrada en `PROTOTIPO-001`
- [ ] Resultado verificado humanamente

## Reglas

1. El cambio es de herramienta, no de diseño.
2. No se rediseñan pantallas.
3. No se reconstruye el prototipo.
4. Todo cambio posterior se registra en un nuevo `CAMBIO-DISENO`.
5. `applied` no equivale a `verified`.

## Relaciones

- Instrucción generada: `INSTRUCCION-PROTO-002`
- Pantallas: `PANTALLAS-001`
- Fundamentos: `FUNDAMENTOS-001`
- Prototipo: `PROTOTIPO-001`
- Iteración: `ITERACION-004`

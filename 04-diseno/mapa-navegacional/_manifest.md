---
title: "mapa-navegacional"
framework_stage: design
human_centered_activity: design_solution
---

# Mapa navegacional — KOSMO

## Propósito

Mantener el mapa navegacional de KOSMO en tres estados:

1. **Propuesto:** `MAPA-NAVEGACION-001` derivado de `STORY-MAP-001`, `MVP`, `PERSONA-001`, `JOURNEY-001`, `PANTALLAS-001` y `FUNDAMENTOS-001`.
2. **Verificado:** `MAPA-NAVEGACION-001` contrastado con `ANALISIS-PROTO-001` después de descargar el prototipo.
3. **Prototipo-primero:** `MAPA-NAVEGACION` creado directamente desde `ANALISIS-PROTO` si no existe diseño previo; el mapeo a `PANTALLAS` queda `pending` y la cobertura `not_assessed`.

## Artefactos

| Artefacto | ID | Estado |
|-----------|-----|--------|
| Mapa navegacional propuesto | `MAPA-NAVEGACION-001` | draft (v1.3.0, propuesto; P-00 → P-02 → P-03 ⇄ P-04 → P-05 → P-06) |
| Verificación contra prototipo | `ANALISIS-PROTO-001` | completed, pendiente de aprobación |
| Propuesta de roadmap y vista previa | `CAMBIO-DISENO-005` | proposed (v0.4.0) |
| Consolidación del flujo | `CAMBIO-DISENO-006` | proposed (v0.1.0) |

## Flujo

```text
STORY-MAP-001 + MVP + PERSONA-001 + JOURNEY-001 + PANTALLAS-001
→ MAPA-NAVEGACION-001 propuesto
→ aprobación
→ INSTRUCCION-PROTO-002 / INSTRUCCION-PROTO-003
→ PROTOTIPO-001
→ SNAPSHOT-PROTO (snapshot + inventario)
→ ANALISIS-PROTO-001
→ reconciliación MAPA-NAVEGACION-001 / PANTALLAS-001 o creación desde ANALISIS-PROTO
→ MAPA-NAVEGACION-001 verificado o prototipo-primero
→ PLAN-PRUEBA-001 / TAREA-PRUEBA-001–006 / EVAL-HEURISTICA
```

## Reglas

1. Cada nodo traza a una historia y una pantalla; en modo prototipo-primero, a `PANTALLA-PROTO`/`ANALISIS-PROTO` y `PANTALLAS` queda `pending`.
2. Cada transición tiene origen, disparador, destino y evidencia.
3. Las rutas confirmadas e inferidas están diferenciadas.
4. Una ruta declarada no equivale a una pantalla verificada.
5. Un componente no equivale a una pantalla.
6. Los diagramas deben coincidir con las tablas.
7. Un `MAPA-NAVEGACION` aprobado no se sobrescribe; se crea una nueva versión.
8. `ANALISIS-PROTO` aporta evidencia estructural; no evalúa usabilidad.
9. La evaluación no debe basarse en rutas no verificadas sin declarar la limitación.
10. La aprobación humana es obligatoria.
11. El snapshot `SNAPSHOT-PROTO` debe estar identificado por ID y hash.
12. En modo prototipo-primero, no se inventan `PANTALLAS`, historias ni cobertura de MVP.

## Trazabilidad

- **Origen:** `STORY-MAP-001`, `MVP`, `PERSONA-001`, `JOURNEY-001`, `PANTALLAS-001`, `FUNDAMENTOS-001`, `FUENTE-004`, `FUENTE-006`, `SNAPSHOT-PROTO-NNN`, `ANALISIS-PROTO-001`, `PROTOTIPO-001`, `INSTRUCCION-PROTO-002`, `INSTRUCCION-PROTO-003`, `CAMBIO-DISENO-004`, `CAMBIO-DISENO-005`.
- **Destino:** `PANTALLAS-001`, `INSTRUCCION-PROTO-002`, `INSTRUCCION-PROTO-003`, `PROTOTIPO-001`, `PLAN-PRUEBA-001`, `TAREA-PRUEBA-001–006`, `EVAL-HEURISTICA`, `CAMBIO-DISENO-004`, `CAMBIO-DISENO-005`, `ITERACION-005`.

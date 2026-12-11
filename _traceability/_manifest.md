---
title: "Trazabilidad"
version: "0.2.3"
---

# Trazabilidad asistida

## Propósito

Mantener registro de relaciones entre artefactos para detectar impactos y facilitar la revisión.

## Archivos

| Archivo | Propósito |
|---------|-----------|
| `vinculos.json` | Vínculos instanciados entre artefactos |
| `matriz-trazabilidad.md` | Matriz legible de relaciones |
| `checkpoint.json` | Snapshot rápido del estado |
| `iterations/registry.json` | Registro de iteraciones |
| `iterations/iter-NNN.md` | Snapshots por iteración |
| `limpieza-2026-10-20.md` | Registro de la limpieza de artefactos |
| `limpieza-2026-10-25.md` | Registro de la limpieza de diseño |

## Cadena mínima de trazabilidad

```text
OBJETIVO/PLAN-INVESTIGACION → PREGUNTA → FUENTE/ENTREVISTA → EVIDENCIA → H → INSIGHT → N
→ PERSONA → JOURNEY/FASE-JOURNEY → OPORTUNIDAD → ACTIVIDAD/PASO/US → MVP
→ FUNDAMENTOS → PANTALLAS → MAPA-NAVEGACION → INSTRUCCION-PROTO → PROTOTIPO → ANALISIS-PROTO
→ MAPA-NAVEGACION verificado → PLAN-PRUEBA/TAREA-PRUEBA/PROTOCOLO → SESION-PRUEBA → EVAL-HEURISTICA → RECOMENDACION
→ CAMBIO-DISENO-004 → CAMBIO-DISENO-005 → CAMBIO-DISENO-006 → INSTRUCCION-PROTO-004 → ITER
```

`DIRECCION-VISUAL` y `MOODBOARD` se conservan archivados en `08-bitacora/archivo-diseno-2026-10-25/` y no forman parte de la cadena activa.

## Formato de vínculo

```yaml
link_id: ""
source_id: ""
target_id: ""
relation_type: ""
created_at: ""
created_by: ""
status: active
validation_status: pending_approval
```

## Reglas

1. Cada vínculo debe registrar: origen, destino, tipo, fecha, creador y estado.
2. Los vínculos se actualizan cuando cambian los artefactos relacionados.
3. No existe motor de propagación automática.
4. La detección de impactos es asistida por el agente orquestador.
5. `ANALISIS-PROTO` analiza un snapshot del prototipo y reconcilia `MAPA-NAVEGACION`/`PANTALLAS`; no modifica artefactos automáticamente.
6. `applied` no equivale a `verified`; una ruta observada en código no equivale a un flujo validado con usuarios.
7. Si `ANALISIS-PROTO`/`MAPA-NAVEGACION` no están verificados, la evaluación debe declarar la limitación y no afirmar cobertura de rutas.

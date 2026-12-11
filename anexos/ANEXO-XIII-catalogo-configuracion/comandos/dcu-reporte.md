---
description: Genera reporte de estado actual del proyecto DCU
agent: orquestador-dcu
---

Genera un reporte completo del estado actual del proyecto. Incluye: fase ISO activa, artefactos creados o modificados recientemente, insights registrados, features pendientes y vínculos de trazabilidad. Revisa `_traceability/matriz-trazabilidad.md` y `_traceability/vinculos.json` para verificar consistencia. Incluye el estado de `SNAPSHOT-PROTO`, `ANALISIS-PROTO`, `PROTOTIPO` y `MAPA-NAVEGACION`: si hay prototipo sin snapshot, prototipo sin análisis o mapa sin reconciliar, indícalo como bloqueo para la evaluación. Incluye también el estado de `PLAN-PRUEBA`, `TAREA-PRUEBA`, `PROTOCOLO`, `SESION-PRUEBA`, la transcripción y su análisis: si existe una sesión sin transcripción procesada, indícalo como bloqueo para cerrar la evaluación y derivar requisitos.

---
description: Procesa el recorrido y dictado del diseño en Figma Design, produce DICTADO-DISENO y prepara el ajuste de MAPA-NAVEGACION y PLAN-PRUEBA
agent: diseniador
---

Procesa el recorrido y dictado del diseño realizado en Figma Design y devuelve la estructura necesaria para ajustar el mapa navegacional y las pruebas de usabilidad.

## Procedimiento

1. Carga la skill `design-walkthrough`.
2. Lee `PROTOTIPO-NNN`, `INSTRUCCION-PROTO-NNN`, `PANTALLAS-NNN`, `MAPA-NAVEGACION-NNN` y `FUNDAMENTOS-NNN`.
3. Verifica que el `PROTOTIPO` corresponda a Figma Design (`external_tool: figma_design`). Si apunta a Figma Make, no continúes con el flujo vigente: informa que se trata de un artefacto legado y ofrece el flujo `prototype-intake`/`prototype-analysis`.
4. Verifica que exista un dictado, transcripción o notas del recorrido. Si no existe, solicita el recorrido antes de crear el artefacto.
5. Ordena el recorrido por pantallas: entrada, flujo principal, flujos secundarios, rutas transversales, estados y retornos.
6. Extrae el inventario de pantallas y estados con evidencia (`observed_in_figma`, `narrated`, `inferred`, `unverifiable`).
7. Extrae la navegación y las transiciones con origen, disparador, destino, condición, tipo y estado.
8. Extrae componentes, patrones, decisiones y diferencias con `PANTALLAS`/`MAPA-NAVEGACION`.
9. Deriva escenarios de prueba habilitados por el diseño real.
10. Crea o actualiza `DICTADO-DISENO-NNN` usando `templates/project/04-diseno/dictado-diseno/dictado-diseno.md`.
11. Entrega el `DICTADO-DISENO` a `navigation-map` para actualizar o reconciliar `MAPA-NAVEGACION-NNN`. No actualices el mapa desde este comando.
12. Prepara el handoff a `@evaluador` con escenarios, rutas verificadas/pendientes, estados y limitaciones para ajustar `PLAN-PRUEBA` y `TAREA-PRUEBA`.
13. Actualiza la trazabilidad y solicita aprobación humana del `DICTADO-DISENO`.

## Entrada

$ARGUMENTS

## Reglas

- No confundir el prompt maestro con el diseño.
- No inventar pantallas, rutas, estados ni decisiones.
- No presentar el `DICTADO-DISENO` como evaluación de usabilidad.
- No actualizar `MAPA-NAVEGACION` desde este comando; la reconciliación pertenece a `navigation-map`.
- No aprobar `PLAN-PRUEBA` ni `TAREA-PRUEBA`; el plan pertenece al `@evaluador`.
- No usar el flujo legado de Figma Make como si fuera el vigente.
- No corregir citas literales sin señalarlo.
- No habilitar la evaluación si el `DICTADO-DISENO` o el `MAPA-NAVEGACION` no están aprobados.

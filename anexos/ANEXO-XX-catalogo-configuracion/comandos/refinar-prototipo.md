---
description: Convierte una orden de texto en un brief de refinamiento para Figma Design (o, en legado, en un prompt para Figma Make/Magic Patterns)
agent: diseniador
---

Recibe la solicitud del usuario y genera un refinamiento incremental del diseño para Figma Design. En el flujo legado, produce un prompt para Figma Make/Magic Patterns.

## Procedimiento

1. Carga la skill `prototype-refinement`.
2. Lee la instrucción vigente `INSTRUCCION-PROTO-NNN`, el diseño `PROTOTIPO-NNN`, `PANTALLAS-NNN`, `MAPA-NAVEGACION-NNN`, `FUNDAMENTOS-NNN` y, si existe, `DICTADO-DISENO-NNN`.
3. Interpreta la solicitud literal sin inventar requisitos.
4. Crea o actualiza `CAMBIO-DISENO-NNN` con la solicitud original, el alcance y lo preservado.
5. Crea `INSTRUCCION-PROTO-NNN` en modo `update`, con el `target_tool` de la instrucción vigente (por defecto `figma_design`) y `supersedes`.
6. Redacta el bloque copiable y el registro interno `NO COPIAR`.
7. Devuelve el Markdown listo para aplicar en Figma Design.
8. Mantén el estado en borrador y solicita aprobación humana.
9. En el flujo vigente, después de que la persona actualice el diseño, indica ejecutar `/procesar-dictado-diseno` para crear el `DICTADO-DISENO` y reconciliar `MAPA-NAVEGACION`.
10. En el flujo legado, después de aplicar y exportar, indica ejecutar `/descargar-prototipo`, luego `/analizar-prototipo` y `/actualizar-navegacion`.

## Entrada

$ARGUMENTS

## Reglas

- No reconstruir el diseño.
- No modificar elementos fuera del alcance.
- No incluir IDs internos en el bloque copiable.
- No cambiar la herramienta registrada sin solicitarlo.
- No marcar el cambio como aplicado o verificado.
- Registrar siempre el `CAMBIO-DISENO`.
- `applied` no equivale a `verified`; en el flujo vigente, verificar con un `DICTADO-DISENO` nuevo; en el legado, con un `ANALISIS-PROTO` nuevo.
- No afirmar que una ruta existe sin `DICTADO-DISENO`, `ANALISIS-PROTO` o verificación visual.
- No presentar el brief como diseño generado en el flujo vigente.
- No usar `/descargar-prototipo` ni `/analizar-prototipo` en el flujo vigente.

---
description: Valida IDs, rutas, frontmatter y compuertas del proyecto
agent: orquestador-dcu
---

Ejecuta el validador de consistencia del framework y reporta errores y advertencias.

## Procedimiento

1. Ejecuta:

```text
node .opencode/scripts/dcu-validate.mjs .
```

2. Presenta el resultado agrupado en errores y advertencias.
3. No corrijas archivos automáticamente.
4. Para cada error, indica el artefacto y la acción mínima necesaria.
5. Para cada advertencia de compuerta, indica qué artefacto falta aprobar.

## Entrada

`$ARGUMENTS` puede indicar una ruta de proyecto. Si está vacío, usa la raíz actual.

## Reglas

- No inventar artefactos ni aprobaciones.
- No modificar archivos durante la validación.
- No presentar una advertencia como error.
- Si hay IDs duplicados, detenerse y reportarlos primero.

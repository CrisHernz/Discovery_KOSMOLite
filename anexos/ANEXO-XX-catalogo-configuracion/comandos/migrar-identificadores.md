---
description: Simula o aplica la migración de IDs legados a la convención canónica
agent: orquestador-dcu
---

Migra los IDs legados de los artefactos del proyecto a la convención canónica de `_contracts/identifiers.md`.

## Procedimiento

1. Ejecuta primero en modo simulación:

```text
node .opencode/scripts/migrate-identifiers.mjs . 
```

2. Presenta la lista de cambios de contenido y de nombres.
3. No apliques nada hasta que el usuario autorice explícitamente la escritura.
4. Si el usuario autoriza, ejecuta:

```text
node .opencode/scripts/migrate-identifiers.mjs . --write
```

5. Después de migrar, ejecuta `/dcu-validate` y revisa los vínculos.
6. Registra el cambio en la bitácora.

## Reglas

- No modificar el contenido inmutable del prototipo descargado.
- No renombrar artefactos aprobados sin registrar la equivalencia.
- No migrar sin autorización humana.
- No sobrescribir archivos existentes durante el renombrado.
- Si hay colisiones de nombres, detenerse y reportarlas.

## Entrada

`$ARGUMENTS` puede indicar una ruta de proyecto. Si está vacío, usa la raíz actual.

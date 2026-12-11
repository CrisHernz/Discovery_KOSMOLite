---
description: (LEGADO Figma Make/Magic Patterns) Analiza estructuralmente el prototipo descargado y registra ANALISIS-PROTO
agent: diseniador
---

> **Legado:** este comando pertenece al flujo de Figma Make/Magic Patterns. En el flujo vigente, el diseño en Figma Design se documenta con `/procesar-dictado-diseno` y no requiere `ANALISIS-PROTO`.

Analiza la estructura real del prototipo descargado o exportado y produce un contexto estructural trazable.

## Procedimiento

1. Carga la skill `prototype-analysis`.
2. Verifica que exista un snapshot en `04-diseno/prototipo-descargado/fuente/SNAPSHOT-PROTO-NNN/` con `_snapshot.md` en `status: ready_for_analysis`. Si falta, ejecuta `/descargar-prototipo` o detente.
3. Lee `inventario/estructura.json` y los informes de candidatos como pistas, nunca como evidencia verificada.
4. Verifica `PROTOTIPO-NNN`. `INSTRUCCION-PROTO-NNN`, `PANTALLAS-NNN` y `MAPA-NAVEGACION-NNN` son condicionales: si faltan, activa `analysis_mode: prototype_first`.
5. Crea `ANALISIS-PROTO-NNN.md` a partir de `templates/project/04-diseno/prototipo-descargado/analisis/prototype-context.md`.
6. Ejecuta la instrucción de `04-diseno/prototipo-descargado/instrucciones/analisis-estructural.md` en modo de solo lectura.
7. Guarda la salida `docs/prototype-context/` en `04-diseno/prototipo-descargado/analisis/ANALISIS-PROTO-NNN/`.
8. Valida que `data/prototype-context.json` sea JSON válido.
9. Contrasta pantallas, rutas, transiciones y componentes con `MAPA-NAVEGACION-NNN` y `PANTALLAS-NNN` cuando existan, solo para registrar diferencias.
10. Registra las diferencias como `pending`; no decidas `update_nav`, `update_pant`, `dchg` ni `no_change` en este comando.
11. Actualiza `PROTOTIPO-NNN` con las observaciones estructurales y el snapshot de origen.
12. Deja `reconciliation_status: pending` e indica que el siguiente paso es `/actualizar-navegacion`.
13. Actualiza la trazabilidad y solicita aprobación humana de `ANALISIS-PROTO`.

## Entrada

$ARGUMENTS

## Reglas

- No modificar el código del prototipo.
- No instalar dependencias ni cambiar configuraciones.
- No inventar pantallas, rutas, componentes ni comportamientos.
- No incluir casos de uso, historias, tareas, pruebas ni recomendaciones.
- No confundir rutas con pantallas ni componentes con pantallas.
- No presentar `ANALISIS-PROTO` como evidencia de usabilidad.
- No sobrescribir un `ANALISIS-PROTO` anterior; crear uno nuevo por snapshot.
- No tratar los candidatos de `prototype-intake` como pantallas, rutas o componentes verificados.
- No actualizar `MAPA-NAVEGACION` ni `PANTALLAS`; esa reconciliación pertenece a `/actualizar-navegacion`.
- No marcar derivados como `review_required` hasta que `navigation-map` confirme el cambio.
- En modo prototipo-primero, no inventar `PANTALLAS`, historias ni cobertura de MVP.

---
description: Reconcilia DICTADO-DISENO (flujo vigente) o ANALISIS-PROTO (legado) con MAPA-NAVEGACION/PANTALLAS y actualiza el mapa navegacional
agent: diseniador
---

Actualiza el mapa navegacional con la evidencia estructural del diseño en Figma Design o, en el flujo legado, del prototipo exportado.

## Procedimiento

1. Carga la skill `navigation-map`. Esta es la única vía para crear o reconciliar el mapa.
2. Lee `DICTADO-DISENO-NNN`, `PROTOTIPO-NNN`, `MAPA-NAVEGACION-NNN`, `PANTALLAS-NNN` e `INSTRUCCION-PROTO-NNN`. Si no existe `DICTADO-DISENO`, lee `ANALISIS-PROTO-NNN` y `SNAPSHOT-PROTO-NNN` para operar en modo legado.
3. Determina el modo:
   - **Flujo vigente:** `PROTOTIPO.external_tool: figma_design` y `DICTADO-DISENO` disponible.
   - **Legado:** prototipo exportado de Figma Make/Magic Patterns y `ANALISIS-PROTO` disponible.
4. Verifica que `DICTADO-DISENO` (flujo vigente) o `ANALISIS-PROTO` (legado) esté en estado `approved`. Si sigue en `pending_approval`, no actualices el mapa: solicita la aprobación humana primero.
5. Si no existe `MAPA-NAVEGACION-NNN`:
   - Flujo vigente: créalo desde `DICTADO-DISENO` con `source_context: design_walkthrough`, `related_walkthrough: DICTADO-DISENO-NNN` y `map_status: verified`.
   - Legado: créalo desde `ANALISIS-PROTO` en modo prototipo-primero con `map_status: verified`, `source_context: prototype`, `design_mapping: pending` y `design_coverage: not_assessed`.
6. Si existen `MAPA-NAVEGACION` y `PANTALLAS`, mapea cada nodo a su nombre estable de `PANTALLAS` y a su nodo del mapa.
7. Compara rutas, pantallas, transiciones, componentes compartidos y estados.
8. Clasifica cada diferencia como `match`, `design_addition`, `design_missing`, `divergence`, `unverifiable` o `unmapped`. En el flujo legado, usa `prototype_addition` para lo que solo aparece en el prototipo.
9. Decide `no_change`, `update_nav`, `update_pant`, `dchg` o `pending`.
10. Actualiza `MAPA-NAVEGACION-NNN` conservando lo inferido y lo pendiente como tal.
11. Si el `MAPA-NAVEGACION` estaba aprobado, crea una nueva versión con `supersedes`; no sobrescribas.
12. Si se requiere cambiar el diseño, crea `CAMBIO-DISENO-NNN` y un `INSTRUCCION-PROTO-NNN` update.
13. Marca los derivados afectados como `review_required`.
14. Actualiza la trazabilidad y solicita aprobación humana.

## Entrada

$ARGUMENTS

## Reglas

- No inventar rutas, pantallas ni transiciones.
- No asumir conexiones por nombres parecidos.
- No convertir una ruta declarada en una pantalla verificada.
- No confundir un componente con una pantalla.
- No usar `DICTADO-DISENO` ni `ANALISIS-PROTO` como evaluación de usabilidad.
- No actualizar `MAPA-NAVEGACION` sin reconciliación explícita.
- No sobrescribir un `MAPA-NAVEGACION` aprobado.
- No inventar `PANTALLAS`, historias, requisitos ni cobertura de MVP en modo prototipo-primero.
- No citar el inventario de candidatos como evidencia confirmada.
- No crear ni actualizar el mapa si `DICTADO-DISENO` (flujo vigente) o `ANALISIS-PROTO` (legado) no están aprobados.
- No delegar la reconciliación a `prototype-analysis`; esta skill es la única dueña del mapa.
- No mezclar el flujo vigente de Figma Design con el flujo legado de Figma Make en el mismo mapa sin registrarlo como diferencia.

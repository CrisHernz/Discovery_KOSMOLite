# Anexo XXII — Muestras de artefactos

| Campo | Valor |
|---|---|
| Tipo | Selección de artefactos |
| Muestras | **17** |
| Criterio | Una muestra representativa por tipo y por actividad del DCU |
| Originales | En las carpetas `01-planificacion/` a `06-iteracion/` |

## Para qué sirve

Este anexo reúne copias literales de artefactos representativos para imprimir, citar o discutir en el documento sin obligar al lector a abrir las 115 filas del catálogo. **No sustituye el Anexo XXI**: el catálogo contiene todos los artefactos; este anexo contiene una selección.

## Selección

| # | Muestra | ID | Etapa | Por qué se incluye |
|---:|---|---|---|---|
| 01 | [`01-OBJETIVO-001-brief-inicial.md`](01-OBJETIVO-001-brief-inicial.md) | `OBJETIVO-001` | 01 | Brief inicial y estructura del contexto. |
| 02 | [`02-EVIDENCIA-017.md`](02-EVIDENCIA-017.md) | `EVIDENCIA-017` | 02 | Evidencia literal con cita, contexto y relación con hallazgo. |
| 03 | [`03-HALLAZGO-010.md`](03-HALLAZGO-010.md) | `HALLAZGO-010` | 02 | Hallazgo que sintetiza evidencias sin convertirlas en requisito. |
| 04 | [`04-INSIGHT-002.md`](04-INSIGHT-002.md) | `INSIGHT-002` | 03 | Insight de seguimiento sobre el flujo. |
| 05 | [`05-NECESIDAD-003.md`](05-NECESIDAD-003.md) | `NECESIDAD-003` | 03 | Necesidad formulada como condición, no como funcionalidad. |
| 06 | [`06-PERSONA-001.md`](06-PERSONA-001.md) | `PERSONA-001` | 03 | Arquetipo del ciudadano desarrollador (v0.2.0). |
| 07 | [`07-JOURNEY-001.md`](07-JOURNEY-001.md) | `JOURNEY-001` | 03 | Recorrido del usuario y puntos de dolor (v0.3.0). |
| 08 | [`08-STORY-MAP-001.md`](08-STORY-MAP-001.md) | `STORY-MAP-001` | 03 | Backbone, historias y línea de corte del MVP (v0.3.0). |
| 09 | [`09-MVP.md`](09-MVP.md) | `MVP` | 03 | Alcance mínimo hasta la vista previa, sin despliegue (v0.2.0). |
| 10 | [`10-FUNDAMENTOS-001.md`](10-FUNDAMENTOS-001.md) | `FUNDAMENTOS-001` | 04 | Paleta, tipografía, accesibilidad y tokens. |
| 11 | [`11-PANTALLAS-001-extracto.md`](11-PANTALLAS-001-extracto.md) | `PANTALLAS-001` §10 | 04 | Extracto de la consolidación: P-00, brief WYSIWYG, capas, acordeón, implementación y vista previa. |
| 12 | [`12-MAPA-NAVEGACION-001.md`](12-MAPA-NAVEGACION-001.md) | `MAPA-NAVEGACION-001` | 04 | Nodos, transiciones y estado de verificación (v1.3.0). |
| 13 | [`13-TAREA-PRUEBA-007.md`](13-TAREA-PRUEBA-007.md) | `TAREA-PRUEBA-007` | 05 | Tarea ejecutada en la sesión formativa. |
| 14 | [`14-PLAN-PRUEBA-001.md`](14-PLAN-PRUEBA-001.md) | `PLAN-PRUEBA-001` | 05 | Plan de prueba con objetivo, participantes y tareas. |
| 15 | [`15-SESION-PRUEBA-001.md`](15-SESION-PRUEBA-001.md) | `SESION-PRUEBA-001` | 05 | Registro de la sesión formativa. |
| 16 | [`16-RECOMENDACION-001.md`](16-RECOMENDACION-001.md) | `RECOMENDACION-001` | 05 | Recomendación UX vinculada a evidencia. |
| 17 | [`17-ITERACION-005.md`](17-ITERACION-005.md) | `ITERACION-005` | 06 | Iteración 2 — Requisitos: disparador, alcance y artefactos afectados. |

## Advertencias

- Las muestras son **copias literales** de la versión indicada. El original y su versión vigente están en la ruta de la etapa correspondiente.
- `PANTALLAS-001` es un archivo de 1.327 líneas; aquí se incluye solo el extracto de la sección 10 (líneas 1137–1318). El original completo está en `04-diseno/pantallas/PANTALLAS-001.md`.
- Ninguna muestra está aprobada. Los estados `draft`, `documented` o `pending_approval` se conservan en el frontmatter de cada copia.
- Las muestras no incluyen transcripciones crudas ni datos personales adicionales; conservan las citas literales que ya estaban en los artefactos originales.
- Si se actualiza un artefacto, vuelve a copiar la muestra y regenera el manifiesto.

## Cómo usarlo en el documento

Opciones de cita:

- **Anexo XXII. Muestras de artefactos.** Disponible en `anexos/ANEXO-XXII-muestras-artefactos/`.
- Para una figura o un extracto, cita la muestra concreta: “Anexo XXII, muestra 06, `PERSONA-001`”.
- Para el inventario completo, usa el Anexo XXI.

## Integridad

Los hashes de las 17 muestras están en `anexos/manifiesto.json` y en `anexos/SHA256SUMS`. Para verificar:

```bash
sha256sum -c anexos/SHA256SUMS
```

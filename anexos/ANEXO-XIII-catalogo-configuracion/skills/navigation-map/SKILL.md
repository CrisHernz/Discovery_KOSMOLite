---
name: navigation-map
metadata:
  framework_stage: design
  human_centered_activity: design_solution
description: Crea y actualiza el mapa navegacional (MAPA-NAVEGACION) desde Story Map/MVP/PANTALLAS o desde el recorrido y dictado del diseño en Figma Design (DICTADO-DISENO); conserva la verificación contra ANALISIS-PROTO como flujo legado. Úsalo antes de INSTRUCCION-PROTO, después de DICTADO-DISENO o cuando solo exista un diseño y se necesite el mapa navegacional.
---

# Mapa navegacional

Documenta la navegación del producto en dos momentos: el mapa propuesto desde el diseño y el mapa verificado contra el diseño real. En el flujo vigente, la verificación se hace contra el `DICTADO-DISENO` del recorrido en Figma Design; en el flujo legado, contra `ANALISIS-PROTO`. El mapa es la fuente para `PANTALLAS`, `INSTRUCCION-PROTO`, tareas de usabilidad y evaluación heurística.

## Propósito

1. Explicitar rutas, pantallas, transiciones y retornos.
2. Trazar cada nodo a historias, requisitos y pantallas.
3. Distinguir lo confirmado de lo inferido y lo pendiente.
4. Reconciliar el diseño propuesto con el diseño realizado sin confundir ambos.
5. Evitar que la evaluación se base en rutas que no existen o que se asumen.

## Cuándo utilizar

- Después de `PANTALLAS-NNN` y antes de `INSTRUCCION-PROTO-NNN` para crear el mapa propuesto.
- Después de `DICTADO-DISENO-NNN` para verificar y actualizar el mapa con el diseño real de Figma Design.
- Después de `ANALISIS-PROTO-NNN` para verificar y actualizar el mapa en el flujo legado de Figma Make.
- Cuando solo exista un diseño en Figma Design y no haya `MAPA-NAVEGACION`/`PANTALLAS`: modo diseño-primero.
- Cuando solo exista un prototipo descargado de Figma Make y no haya `MAPA-NAVEGACION`/`PANTALLAS`: modo prototipo-primero (legado).
- Cuando una evaluación revele que una ruta no existe o funciona distinto.
- Cuando un `CAMBIO-DISENO-NNN` cambie pantallas, transiciones o puntos de entrada.
- Antes de diseñar `TAREA-PRUEBA-NNN` o `EVAL-HEURISTICA-NNN`.

## Entradas

### Para el mapa propuesto

- `STORY-MAP-NNN`, `MVP` y stories del MVP.
- `PERSONA-NNN` y `JOURNEY-NNN`.
- `PANTALLAS-NNN`.
- `FUNDAMENTOS-NNN` cuando aplique.
- Restricciones de plataforma o navegación.

### Para el mapa verificado con `DICTADO-DISENO` (flujo vigente)

- `DICTADO-DISENO-NNN` completo y aprobado.
- `PROTOTIPO-NNN` con `external_tool: figma_design`.
- `INSTRUCCION-PROTO-NNN` cuando exista.
- `MAPA-NAVEGACION-NNN` propuesto, si existe.
- `PANTALLAS-NNN`, si existe.
- Confirmación humana de que el `DICTADO-DISENO` corresponde al diseño recorrido en Figma Design.

### Para el mapa verificado con `ANALISIS-PROTO` (legado)

- `ANALISIS-PROTO-NNN` completo y aprobado.
- `PROTOTIPO-NNN` y `INSTRUCCION-PROTO-NNN` cuando existan.
- `MAPA-NAVEGACION-NNN` propuesto, si existe.
- `PANTALLAS-NNN`, si existe.
- Snapshot de `prototype-intake` (`SNAPSHOT-PROTO-NNN`) con `_snapshot.md` e inventario.
- Confirmación humana de la fuente analizada.

### Para el mapa prototipo-primero (legado)

- `ANALISIS-PROTO-NNN` completo y aprobado.
- `SNAPSHOT-PROTO-NNN` con hash e inventario.
- `PROTOTIPO-NNN`.
- Confirmación humana de que el snapshot corresponde al prototipo.
- No se requieren `PANTALLAS` ni `MAPA-NAVEGACION` previos.

## Dos estados del artefacto

| Estado | `map_status` | `source_context` | Significado |
|--------|--------------|------------------|-------------|
| Propuesto | `proposed` | `design` | Deriva de historias, journey y pantallas; aún no se contrasta con el diseño real |
| Verificado con dictado | `verified` | `design_walkthrough` o `mixed` | Se contrastó con `DICTADO-DISENO`; las rutas confirmadas tienen evidencia del recorrido en Figma Design |
| Verificado con análisis | `verified` | `prototype` o `mixed` | Se contrastó con `ANALISIS-PROTO`; las rutas confirmadas tienen evidencia de código (legado) |
| Prototipo-primero | `verified` | `prototype` | Se creó directamente desde `ANALISIS-PROTO`; no hay diseño previo contra el cual reconciliar (legado) |
| Desactualizado | `outdated` | `mixed` | El diseño o el prototipo cambiaron y el mapa requiere nueva versión |

## Procedimiento para el mapa propuesto

### 1. Verificar entradas

Comprobar que existen y están aprobadas:

- Story Map y MVP.
- Personas y Journey Maps.
- Pantallas.

Si falta una entrada, no inventar rutas. Registrar la ausencia y mantener el mapa en `draft`.

### 2. Identificar puntos de entrada

- Pantalla de entrada.
- Rutas principales.
- Rutas secundarias.
- Rutas transversales.
- Rutas protegidas o condicionadas, si existen.

### 3. Inventariar nodos

Cada nodo debe tener:

- Nombre estable.
- Pantalla asociada (`P-NN` de `PANTALLAS`).
- Etapa, subpaso o contexto.
- Historia(s) de origen.
- Requisito(s) cuando exista.
- Tipo: pantalla, overlay, panel o estado.

No crear nodos a partir de nombres de archivos o componentes.

### 4. Documentar transiciones

Para cada transición:

| Campo | Contenido |
|-------|-----------|
| Origen | Nodo de partida |
| Disparador | Acción o condición |
| Tipo | Navegación, apertura de overlay, retorno, cancelación, redirección |
| Destino | Nodo o estado de destino |
| Condición | Regla que habilita o bloquea |
| Evidencia | Historia, requisito, pantalla o archivo |
| Estado | `confirmed_by_design`, `inferred`, `pending` |

No asumir que dos pantallas están conectadas por su nombre.

### 5. Dibujar diagramas

- Un diagrama general.
- Diagramas independientes para áreas complejas.
- Diagramas de jerarquía cuando aporten claridad.
- Identificadores consistentes con las tablas.
- Rutas confirmadas con línea continua; inferidas o pendientes con línea punteada y nota.

### 6. Verificar cobertura

- Toda historia del MVP tiene al menos una ruta.
- Todo nodo traza a una historia y una pantalla.
- Todo retorno tiene destino.
- No hay rutas huérfanas sin explicación.
- Las transiciones condicionadas declaran la condición.

### 7. Solicitar aprobación

- Diseñador/Investigador UX: coherencia y legibilidad.
- PO: alcance y prioridad cuando cambie.
- El mapa queda en `draft` hasta aprobación.

## Procedimiento para el mapa verificado con `DICTADO-DISENO`

Usar este modo cuando exista un diseño en Figma Design documentado con `DICTADO-DISENO-NNN`. Es el flujo vigente.

### 1. Verificar el dictado y el diseño

- Confirmar que `DICTADO-DISENO-NNN` está en estado `approved`.
- Confirmar que `PROTOTIPO-NNN` tiene `external_tool: figma_design` y `source_walkthrough_id`.
- Leer el `DICTADO-DISENO` completo: pantallas, transiciones, estados, componentes, decisiones, diferencias y preguntas abiertas.
- Confirmar que el dictado corresponde al diseño recorrido; si no, no actualizar el mapa.

### 2. Reconciliar nodos

- Comparar el inventario de pantallas y estados del dictado con los nodos del mapa propuesto.
- Conservar nodos existentes; agregar nodos nuevos con evidencia `confirmed_by_design_walkthrough`.
- No crear nodos a partir de nombres de capas, frames o componentes.
- Registrar diferencias entre `PANTALLAS` y el diseño real.

### 3. Reconciliar transiciones

- Para cada transición del dictado, registrar origen, disparador, destino, condición, tipo y evidencia.
- Estados permitidos: `confirmed_by_design_walkthrough`, `inferred`, `pending`, `unverifiable`.
- No asumir conexiones que el dictado no narre.
- Si el dictado no cubre una transición, marcarla `pending` y registrar la pregunta.

### 4. Verificar cobertura

- Toda historia del MVP con ruta en el diseño tiene nodo y transición.
- Toda pantalla del dictado está en el mapa.
- Todo retorno tiene destino.
- Las rutas no cubiertas por el dictado se declaran `pending` o `not_covered`.
- No afirmar cobertura total si el recorrido fue parcial.

### 5. Actualizar diagramas

- Diagramas coherentes con las tablas.
- Rutas confirmadas por el dictado con línea continua; inferidas o pendientes con línea punteada y nota.
- Indicar `source_context: design_walkthrough` y `related_walkthrough: DICTADO-DISENO-NNN`.

### 6. Registrar diferencias y decisiones

- Diferencias entre diseño propuesto y diseño real.
- Diferencias entre `PANTALLAS` y el diseño real.
- Decisiones: actualizar diseño, actualizar mapa o abrir `CAMBIO-DISENO`.
- Si el diseño real contradice el MVP, abrir `CAMBIO-DISENO` y no silenciar la diferencia.

### 7. Solicitar aprobación

- Diseñador/Investigador UX: coherencia, evidencia y legibilidad.
- PO: alcance y prioridad cuando cambie.
- El mapa queda en `draft` hasta aprobación.

## Procedimiento para el mapa prototipo-primero (legado)

Usar este modo cuando no exista `MAPA-NAVEGACION-NNN` ni `PANTALLAS-NNN`, o cuando el objetivo sea obtener la navegación real de un prototipo de Figma Make antes de documentar el diseño.

### 1. Verificar el snapshot y el ANALISIS-PROTO

- Confirmar `SNAPSHOT-PROTO-NNN`, `_snapshot.md`, hash y `status: ready_for_analysis`.
- Leer `ANALISIS-PROTO-NNN/02-screen-inventory.md`, `04-navigation-structure.md`, `05-navigation-diagrams.md`, `07-uncertainties.md` y el JSON.
- Confirmar que `ANALISIS-PROTO` está en estado `approved`. Si sigue en `pending_approval`, no crear ni actualizar el mapa: solicitar la aprobación humana primero.

### 2. Crear nodos desde pantallas reales

- Cada `PANTALLA-PROTO-NNN` confirmado por código se convierte en un nodo de `MAPA-NAVEGACION` con nombre estable.
- No crear nodos a partir de archivos, componentes o rutas aisladas.
- Si una pantalla es dudosa, no crear nodo: registrarla como incertidumbre.

### 3. Crear transiciones desde ANALISIS-PROTO

- Cada transición confirmada por código se registra con origen, disparador, tipo, destino y evidencia.
- Las transiciones inferidas se marcan como `inferred`.
- Las rutas declaradas sin pantalla se marcan como `pending` y no se presentan como conexiones confirmadas.

### 4. Declarar el estado del mapa

En el frontmatter:

```yaml
map_status: verified
source_context: prototype
verified_against_prototype: true
related_prototype: PROTOTIPO-NNN
related_context: ANALISIS-PROTO-NNN
source_snapshot: SNAPSHOT-PROTO-NNN
design_mapping: pending
design_coverage: not_assessed
```

En el cuerpo, declarar:

- Que el mapa se creó desde el prototipo, no desde un diseño previo.
- Que `PANTALLAS` no existe o no está mapeado.
- Que la cobertura de historias, requisitos y MVP no se evaluó.
- Que las rutas confirmadas son estructura de código, no validación de usabilidad.

### 5. No inventar el diseño faltante

- No crear `PANTALLAS`, historias, requisitos ni criterios de aceptación.
- No afirmar que una pantalla cubre una historia.
- No usar el mapa para aprobar cobertura funcional.
- Si el proyecto requiere `PANTALLAS`, crearlo después con la skill `screen-design` y reconciliar.

### 6. Aprobar y registrar

- `MAPA-NAVEGACION` requiere aprobación humana.
- Revisor principal: Diseñador/Investigador UX.
- Revisor secundario: Evaluador/Investigador UX.
- Registrar la limitación de cobertura y el mapeo pendiente.
- Actualizar trazabilidad con `SNAPSHOT-PROTO`, `ANALISIS-PROTO`, `PROTOTIPO` y `MAPA-NAVEGACION`.

## Procedimiento para el mapa verificado

### 1. Leer el análisis estructural

De `ANALISIS-PROTO-NNN` leer:

- `02-screen-inventory.md`
- `04-navigation-structure.md`
- `05-navigation-diagrams.md`
- `07-uncertainties.md`
- `data/prototype-context.json`

Del snapshot `SNAPSHOT-PROTO-NNN` leer:

- `_snapshot.md`
- `inventario/estructura.json`
- `inventario/pantallas-candidatas.md`
- `inventario/navegacion-candidata.md`

Los candidatos del inventario sirven para orientar la lectura; no sustituyen la evidencia de `ANALISIS-PROTO`.

### 2. Mapear pantallas locales

Crear una tabla de correspondencia:

| `ANALISIS-PROTO` | `PANTALLAS` | `MAPA-NAVEGACION` | Estado |
|--------|--------|-------|--------|
| `PANTALLA-PROTO-001` | `P-01` | Nodo de entrada | `match` / `prototype_addition` / `design_missing` / `divergence` / `unverifiable` |

`PANTALLA-PROTO-NNN` es un identificador local del análisis. No sustituye el nombre estable de `PANTALLAS` ni el nodo de `MAPA-NAVEGACION`.

### 3. Comparar transiciones

Para cada transición del mapa propuesto:

- ¿Existe en el prototipo?
- ¿Tiene el mismo origen y destino?
- ¿El disparador es el mismo?
- ¿La condición se cumple?
- ¿Hay transiciones nuevas no documentadas?

Clasificar cada diferencia con la misma escala de `ANALISIS-PROTO`.

### 4. Decidir

| Decisión | Cuándo |
|----------|--------|
| `no_change` | Coincide y está confirmado |
| `update_nav` | El mapa debe reflejar la estructura real |
| `update_pant` | La descripción de pantallas debe cambiar |
| `dchg` | El prototipo debe cambiar para alinearse con el diseño |
| `pending` | Falta evidencia o revisión humana |

No corregir silenciosamente. Toda diferencia debe quedar registrada.

### 5. Actualizar el MAPA-NAVEGACION

- Si el artefacto está en `draft`, actualizar la versión.
- Si está `approved`, crear una nueva versión con `supersedes`.
- Actualizar frontmatter:
  - `map_status`
  - `source_context`
  - `verified_against_prototype`
  - `related_prototype`
  - `related_context`
  - `source_snapshot`
  - `design_mapping`
  - `design_coverage`
  - `verified_routes`
  - `inferred_transitions`
  - `pending_transitions`
- Añadir la sección "Verificación contra el prototipo descargado".
- Actualizar tablas y diagramas.
- Mantener las transiciones inferidas o pendientes marcadas.

### 6. Actualizar derivados

- Si cambian pantallas o rutas, marcar `PANTALLAS`, `INSTRUCCION-PROTO`, `PLAN-PRUEBA`, `TAREA-PRUEBA` y `EVAL-HEURISTICA` como `review_required` cuando corresponda.
- Si el cambio ocurre después de evaluación, registrar `ITERACION-NNN`.
- Si se requiere modificar el prototipo, crear `CAMBIO-DISENO-NNN` y `INSTRUCCION-PROTO-NNN` update.

### 7. Aprobar y registrar

- `MAPA-NAVEGACION` requiere aprobación humana.
- Revisor principal: Diseñador/Investigador UX.
- Revisor secundario: Evaluador/Investigador UX y PO cuando cambie alcance.
- Actualizar trazabilidad.

## Plantilla

- `templates/project/04-diseno/mapa-navegacional/mapa-navegacional.md`
- `templates/project/04-diseno/mapa-navegacional/_manifest.md`

## Salidas

- `04-diseno/mapa-navegacional/{MAPA-NAVEGACION-NNN}.md`
- Actualización de `_traceability/vinculos.json` y `_traceability/matriz-trazabilidad.md`
- `CAMBIO-DISENO-NNN` / `INSTRUCCION-PROTO-NNN` update si se requiere alinear el prototipo
- `ITERACION-NNN` si el cambio proviene de evaluación
- Insumo para `PANTALLAS`, `INSTRUCCION-PROTO`, `PLAN-PRUEBA`, `TAREA-PRUEBA` y `EVAL-HEURISTICA`

## Reglas

1. No inventar rutas, pantallas ni transiciones.
2. No confundir una ruta declarada con una pantalla verificada.
3. No confundir un componente con una pantalla.
4. No asumir conexiones por nombres parecidos.
5. Cada transición debe tener origen, disparador, destino y evidencia.
6. Distinguir `confirmed_by_design`, `confirmed_by_design_walkthrough`, `confirmed_by_code`, `inferred`, `pending` y `unverifiable`.
7. Los diagramas deben coincidir con las tablas.
8. No sobrescribir un `MAPA-NAVEGACION` aprobado.
9. No usar `DICTADO-DISENO` ni `ANALISIS-PROTO` como evaluación de usabilidad.
10. No actualizar `MAPA-NAVEGACION` sin reconciliación explícita.
11. La aprobación humana es obligatoria.
12. Si no se puede verificar una transición, se marca como pendiente y no se presenta como confirmada.
13. En modo prototipo-primero, `MAPA-NAVEGACION` se crea desde `ANALISIS-PROTO`; no se inventan `PANTALLAS`, historias ni cobertura de MVP.
14. `design_mapping: pending` y `design_coverage: not_assessed` son obligatorios cuando no existe diseño previo.
15. El snapshot `SNAPSHOT-PROTO` debe estar identificado por ID y hash antes de crear el mapa en el flujo legado.
16. No se cita el inventario de candidatos como evidencia confirmada.
17. Esta skill es la única dueña de crear o reconciliar `MAPA-NAVEGACION`; `prototype-analysis` solo entrega diferencias y `design-walkthrough` solo entrega el dictado.
18. En el flujo vigente, no se crea ni actualiza el mapa si `DICTADO-DISENO` no está en estado `approved`.
19. En el flujo legado, no se crea ni actualiza el mapa si `ANALISIS-PROTO` no está en estado `approved`.
20. Un dictado parcial no habilita cobertura total: las rutas no recorridas se marcan `pending` o `not_covered`.

## Criterios de aceptación

1. El mapa tiene punto de entrada, nodos y transiciones.
2. Cada nodo traza a historia, pantalla y requisito cuando exista; en modo prototipo-primero, a `PANTALLA-PROTO`/`ANALISIS-PROTO` y `PANTALLAS` queda `pending`.
3. Cada transición tiene evidencia y estado.
4. Los diagramas coinciden con las tablas.
5. Las rutas confirmadas e inferidas están diferenciadas.
6. La cobertura del MVP está verificada, justificada o declarada como `not_assessed`.
7. En el flujo vigente, la reconciliación con `DICTADO-DISENO` está registrada y el dictado está aprobado.
8. En el flujo legado, la reconciliación con `ANALISIS-PROTO` está registrada.
9. Las diferencias tienen decisión.
10. Los derivados afectados están marcados.
11. El artefacto tiene frontmatter completo y aprobación pendiente o registrada.
12. En el flujo legado, el snapshot `SNAPSHOT-PROTO` y el `ANALISIS-PROTO` de origen están identificados.
13. En modo prototipo-primero, la ausencia de `PANTALLAS` y de cobertura de diseño está declarada.
14. En el flujo vigente, el mapa declara `source_context: design_walkthrough` y `related_walkthrough` cuando corresponde.

## Errores posibles

| Error | Causa | Solución |
|-------|-------|----------|
| Candidato convertido en nodo | Se usó `prototype-intake` como si fuera `ANALISIS-PROTO` | Confirmar la pantalla en el análisis estructural |
| Cobertura de MVP inventada | Se creó `MAPA-NAVEGACION` desde prototipo sin historias | Declarar `design_coverage: not_assessed` |
| Ruta sin pantalla | Se asumió una conexión | Verificar en `DICTADO-DISENO`/`ANALISIS-PROTO` o marcar pendiente |
| Pantalla duplicada | Se creó un nodo por cada archivo | Agrupar por vista real |
| Diagrama distinto a la tabla | Se editaron por separado | Regenerar el diagrama desde la tabla |
| Transición confirmada sin evidencia | Se infirió por el nombre | Marcarla como inferida o pendiente |
| `MAPA-NAVEGACION` sobrescrito | Se editó un aprobado | Crear nueva versión |
| Evaluación con rutas inexistentes | No se reconcilió con el dictado o el análisis | Verificar antes de `PLAN-PRUEBA` |
| `PANTALLA-PROTO` tratado como ID global | Se confundió el ID local del análisis | Mapear a `PANTALLAS`/`MAPA-NAVEGACION` |
| Mapa actualizado sin `DICTADO-DISENO` aprobado | Se usó un dictado en `draft` | Solicitar aprobación humana primero |
| Dictado parcial tratado como cobertura total | Se generalizó el recorrido | Marcar rutas no recorridas como `pending`/`not_covered` |

## Trazabilidad

- **Origen:** `STORY-MAP-NNN`, `MVP`, `PERSONA-NNN`, `JOURNEY-NNN`, `PANTALLAS-NNN`, `FUNDAMENTOS-NNN`, `DICTADO-DISENO-NNN`, `PROTOTIPO-NNN`, `INSTRUCCION-PROTO-NNN`; legado: `SNAPSHOT-PROTO-NNN`, `ANALISIS-PROTO-NNN`.
- **Destino:** `PANTALLAS-NNN`, `INSTRUCCION-PROTO-NNN`, `PROTOTIPO-NNN`, `PLAN-PRUEBA-NNN`, `TAREA-PRUEBA-NNN`, `EVAL-HEURISTICA-NNN`, `CAMBIO-DISENO-NNN`, `ITERACION-NNN`.

---
name: prototype-analysis
metadata:
  framework_stage: design
  human_centered_activity: design_solution
description: (LEGADO Figma Make/Magic Patterns) Analiza estructuralmente el prototipo descargado o exportado, produce ANALISIS-PROTO y registra las diferencias con el diseño para que navigation-map cree o reconcilie el mapa navegacional. Úsalo después de prototype-intake y solo en el flujo legado; en el flujo vigente usa design-walkthrough.
---

# Análisis estructural del prototipo descargado (legado)

> **Legado:** esta skill pertenece al flujo de Figma Make/Magic Patterns. En el flujo vigente, el diseño se realiza en Figma Design y se documenta con `DICTADO-DISENO` mediante la skill `design-walkthrough`. Usa `prototype-analysis` solo para prototipos exportados existentes o cuando el usuario pida explícitamente el flujo legado.

Convierte el prototipo descargado en evidencia estructural verificable. El resultado no es una evaluación de usabilidad ni una propuesta de rediseño: es el contexto técnico de lo que realmente existe en la implementación.

## Propósito

Permitir que el framework:

1. Registre qué contiene el prototipo descargado de Figma Make.
2. Verifique si las rutas, pantallas, transiciones y componentes coinciden con `MAPA-NAVEGACION-NNN` y `PANTALLAS-NNN`, cuando existan.
3. Registre las diferencias y las incertidumbres para que la skill `navigation-map` cree o reconcilie el mapa.
4. Entregue contexto confiable a la evaluación, sin confundir estructura con usabilidad.

Esta skill **no actualiza** `MAPA-NAVEGACION` ni `PANTALLAS`. La reconciliación y la escritura del mapa pertenecen a `navigation-map`.

## Cuándo utilizar

- Después de copiar una instrucción `INSTRUCCION-PROTO-NNN` en Figma Make o Magic Patterns y descargar o exportar el prototipo.
- Después de un `update` significativo que genere una nueva versión del prototipo.
- Antes de diseñar `PLAN-PRUEBA-NNN`, `TAREA-PRUEBA-NNN` o una evaluación heurística `EVAL-HEURISTICA-NNN`.
- Cuando se necesite verificar si el prototipo implementado coincide con `PANTALLAS-NNN` y `MAPA-NAVEGACION-NNN`.
- Cuando una evaluación o un cambio de diseño requiera conocer la estructura real antes de decidir.

No usar para:

- Diseñar funcionalidades nuevas.
- Crear casos de uso, historias de usuario, tareas o pruebas.
- Evaluar usabilidad, accesibilidad o fidelidad visual.
- Recomendar rediseños.
- Modificar el código del prototipo.

## Entradas obligatorias

- Snapshot de fuente creado por `prototype-intake` (`SNAPSHOT-PROTO-NNN`), con `_snapshot.md` e inventario.
- Prototipo descargado o exportado, accesible en modo lectura.
- Registro del prototipo (`PROTOTIPO-NNN`).
- Instrucción que lo originó (`INSTRUCCION-PROTO-NNN`) cuando exista.

## Entradas condicionales

- Pantallas (`PANTALLAS-NNN`) y mapa navegacional (`MAPA-NAVEGACION-NNN`) cuando existan, solo como referencia de comparación.
- Fundamentos visuales (`FUNDAMENTOS-NNN`) cuando se requiera contexto de valores.

Si `PANTALLAS` o `MAPA-NAVEGACION` no existen, el análisis puede ejecutarse en **modo prototipo-primero**: `ANALISIS-PROTO` describe la estructura real y `navigation-map` crea el mapa después. No se inventan `PANTALLAS`, historias ni requisitos.

## Entradas opcionales

- Inventario de candidatos de `prototype-intake`.
- Referencia de diseño complementaria (Figma u otra fuente autorizada).
- Documentación del prototipo.
- Capturas de pantalla o videos.
- Confirmación humana de que la descarga corresponde a la versión esperada.

## Estructura de trabajo

```text
04-diseno/prototipo-descargado/
├── _manifest.md
├── instrucciones/
│   └── analisis-estructural.md
├── fuente/
│   └── SNAPSHOT-PROTO-AAAAMMDD-HHMMSS/
│       ├── _snapshot.md
│       ├── contenido/
│       └── inventario/
│           ├── estructura.json
│           ├── pantallas-candidatas.md
│           ├── navegacion-candidata.md
│           ├── componentes-candidatos.md
│           └── layouts-candidatos.md
└── analisis/
    ├── ANALISIS-PROTO-001.md
    └── ANALISIS-PROTO-001/
        ├── 00-overview.md
        ├── 01-project-structure.md
        ├── 02-screen-inventory.md
        ├── 03-component-hierarchy.md
        ├── 04-navigation-structure.md
        ├── 05-navigation-diagrams.md
        ├── 06-context-reference.md
        ├── 07-uncertainties.md
        └── data/
            └── prototype-context.json
```

La carpeta `ANALISIS-PROTO-NNN/` conserva exactamente la salida de la instrucción. No se renombran ni se mezclan archivos.

## Procedimiento

### 1. Verificar la fuente y el snapshot

1. Confirmar que existe `_snapshot.md` en `04-diseno/prototipo-descargado/fuente/SNAPSHOT-PROTO-NNN/`.
2. Confirmar que `status: ready_for_analysis`, que la fuente es legible y que corresponde al prototipo que se quiere analizar.
3. Leer `inventario/estructura.json` y los informes de candidatos como pistas, nunca como evidencia verificada.
4. Registrar `source_snapshot_id`, `source_snapshot_hash` (el `content_hash` del snapshot), `source_snapshot_origin_hash` (el `source_hash` del ZIP/HTML original, si difiere), `source_prototype_reference`, `source_snapshot` y `source_type`.
5. Si no hay snapshot o acceso, ejecutar `/descargar-prototipo` o detenerse y registrar la limitación. No inferir la estructura.

### 2. Registrar el análisis

Crear `ANALISIS-PROTO-NNN.md` a partir de `templates/project/04-diseno/prototipo-descargado/analisis/prototype-context.md`.

Registrar:

- `source_prototype_id`: `PROTOTIPO-NNN`.
- `source_prototype_reference`: ruta local, URL o identificador.
- `source_snapshot_id`: `SNAPSHOT-PROTO-NNN`.
- `source_snapshot_hash`: `content_hash` del snapshot (hash combinado del contenido).
- `source_snapshot_origin_hash`: `source_hash` del ZIP/HTML descargado, si difiere del contenido.
- `source_snapshot`: commit, fecha, hash o versión descargada.
- `source_type`: `export`, `repository`, `url` o `mixed`.
- `analysis_mode`: `design_baseline` o `prototype_first`.
- `analysis_scope`: `full` o `partial`.
- `analysis_status`: `in_progress`.
- `output_location`: `04-diseno/prototipo-descargado/analisis/ANALISIS-PROTO-NNN/`.
- `related_navigation_map`: `MAPA-NAVEGACION-NNN` o `null`.
- `reconciliation_status`: `pending`.

No crear un `ANALISIS-PROTO` nuevo si ya existe uno para el mismo snapshot. Si el prototipo cambió, crear `ANALISIS-PROTO-NNN+1`.

### 3. Ejecutar la instrucción de análisis

1. Copiar el bloque de `04-diseno/prototipo-descargado/instrucciones/analisis-estructural.md`.
2. Ejecutarlo contra la fuente descargada, en modo de solo lectura.
3. Exigir la salida `docs/prototype-context/` con los ocho documentos y el JSON.
4. No modificar el código fuente, no instalar dependencias y no cambiar configuraciones.

### 4. Trasladar la salida

1. Copiar `docs/prototype-context/` a `04-diseno/prototipo-descargado/analisis/ANALISIS-PROTO-NNN/`.
2. Mantener nombres y estructura.
3. No sobrescribir un análisis anterior.
4. Actualizar `analysis_status: completed` y `output_location`.

### 5. Validar la salida

- `data/prototype-context.json` es JSON válido.
- El inventario de pantallas no confunde archivos o componentes con pantallas.
- Las rutas declaradas no se presentan como pantallas verificadas.
- Las transiciones tienen origen, disparador, destino y evidencia.
- Los diagramas coinciden con las tablas.
- Las referencias a archivos existen en la fuente o están marcadas como no verificadas.
- Las incertidumbres están registradas.
- No hay casos de uso, historias, tareas, escenarios de prueba, métricas de usabilidad ni recomendaciones de rediseño.

### 6. Registrar diferencias para la reconciliación

Si existen `MAPA-NAVEGACION-NNN` y `PANTALLAS-NNN`:

1. Leer `ANALISIS-PROTO-NNN/02-screen-inventory.md`, `04-navigation-structure.md`, `05-navigation-diagrams.md`, `07-uncertainties.md` y el JSON.
2. Proponer el mapeo de cada pantalla local `PANTALLA-PROTO-NNN` a su nombre estable de `PANTALLAS-NNN` y a su nodo de `MAPA-NAVEGACION-NNN`.
3. Comparar rutas, pantallas, transiciones, componentes compartidos y estados.
4. Clasificar cada diferencia:

| Estado | Significado |
|--------|-------------|
| `match` | El prototipo coincide con el diseño documentado |
| `prototype_addition` | El prototipo contiene algo no previsto en el diseño |
| `design_missing` | El diseño documentado no aparece en el prototipo |
| `divergence` | Ambos existen pero difieren |
| `unverifiable` | No se puede confirmar con la evidencia disponible |

5. Registrar la tabla de diferencias en `06-context-reference.md` y en el cuerpo de `ANALISIS-PROTO-NNN.md` con estado `pending`.
6. **No decidir** `update_nav`, `update_pant`, `dchg` ni `no_change`: esa decisión pertenece a `navigation-map` durante `/actualizar-navegacion`.
7. No actualizar automáticamente `MAPA-NAVEGACION` ni `PANTALLAS`.

Si **no existen** `MAPA-NAVEGACION-NNN` ni `PANTALLAS-NNN`:

1. Registrar `analysis_mode: prototype_first`.
2. Producir `ANALISIS-PROTO` completo con el inventario real de pantallas, rutas, transiciones y componentes.
3. Dejar `reconciliation_status: pending` y `related_navigation_map: null`.
4. No inventar `PANTALLAS`, historias, requisitos ni cobertura de MVP.
5. Indicar que el siguiente paso es `/actualizar-navegacion` para crear el mapa desde `ANALISIS-PROTO`.

### 7. Preparar la entrega a navigation-map

No escribir el mapa navegacional desde esta skill.

- Dejar `reconciliation_status: pending` y registrar las diferencias.
- Indicar en la salida que `navigation-map` debe crear o reconciliar `MAPA-NAVEGACION` con `map_status: verified`, `source_context: prototype` o `mixed`, y `verified_against_prototype: true`.
- Mantener las transiciones inferidas o pendientes claramente marcadas para que `navigation-map` las conserve como tales.
- No convertir una ruta declarada en una pantalla verificada.
- No afirmar cobertura de historias o MVP si no existe el diseño de origen.

### 8. Actualizar PROTOTIPO y marcar derivados

- En `PROTOTIPO-NNN`, registrar qué pantallas y rutas fueron observadas por código. Distinguir:
  - `declared`: lo que pedía `INSTRUCCION-PROTO`/`PANTALLAS`.
  - `observed`: lo que confirma `ANALISIS-PROTO`.
  - `verified`: lo que una persona confirmó visualmente.
- Marcar `PLAN-PRUEBA`, `TAREA-PRUEBA`, `EVAL-HEURISTICA` y otros derivados como `review_required` solo cuando `navigation-map` confirme un cambio de pantallas, rutas o transiciones.
- Si el análisis ocurre después de una evaluación, registrar `ITERACION-NNN`.

### 9. Aprobar y registrar

- Cambiar `ANALISIS-PROTO` a `pending_approval`.
- Revisor principal: Diseñador/Investigador UX.
- Revisor secundario: Evaluador/Investigador UX.
- Registrar la aprobación en el frontmatter y en la bitácora.
- Actualizar `_traceability/vinculos.json` y `_traceability/matriz-trazabilidad.md`.

## Salidas

- `04-diseno/prototipo-descargado/analisis/ANALISIS-PROTO-NNN.md`
- `04-diseno/prototipo-descargado/analisis/ANALISIS-PROTO-NNN/` con los ocho documentos y el JSON
- Tabla de diferencias con estado `pending` para `navigation-map`
- `05-evaluacion/prototipos/PROTOTIPO-NNN.md` con observaciones de estructura
- `ITERACION-NNN` si el análisis ocurre después de evaluación
- Trazabilidad actualizada

No produce ni modifica `MAPA-NAVEGACION`, `PANTALLAS`, `CAMBIO-DISENO` ni `INSTRUCCION-PROTO`.

## Reglas

1. La fuente se analiza en modo de solo lectura.
2. No se modifica el código del prototipo.
3. No se instalan dependencias ni se cambian configuraciones.
4. No se inventan pantallas, rutas, componentes ni comportamientos.
5. No se confunde un archivo o componente con una pantalla.
6. No se confunde una ruta declarada con una pantalla verificada.
7. Cada afirmación debe tener una fuente: código, diseño o documentación.
8. Las inferencias se marcan como `inferred` y explican su base.
9. Lo no verificable se marca como `unverifiable`.
10. `ANALISIS-PROTO` no es evidencia de usabilidad.
11. `ANALISIS-PROTO` no sustituye `PANTALLAS`, `PROTOTIPO` ni una prueba con usuarios.
12. Un nuevo snapshot genera un nuevo `ANALISIS-PROTO`; no se sobrescribe el anterior.
13. Las diferencias no se corrigen silenciosamente: se registran y se entregan a `navigation-map`.
14. La aprobación humana es obligatoria antes de usar el análisis para actualizar `MAPA-NAVEGACION` o `PANTALLAS`.
15. Si no se puede inspeccionar visualmente el prototipo, se declara y se limitan las conclusiones a lo verificable.
16. El inventario de `prototype-intake` es de candidatos; no se cita como evidencia confirmada.
17. En modo prototipo-primero, `navigation-map` crea el mapa desde `ANALISIS-PROTO` y el mapeo a `PANTALLAS` queda `pending`; no se inventan pantallas de diseño.
18. `ANALISIS-PROTO` no se aprueba si la fuente no tiene snapshot, hash o limitaciones declaradas.

## Criterios de aceptación

1. Existe un `ANALISIS-PROTO-NNN` con snapshot y fuente identificados.
2. El `ANALISIS-PROTO` referencia `source_snapshot_id` y `source_snapshot_hash` de `prototype-intake`.
3. La carpeta `ANALISIS-PROTO-NNN/` contiene los ocho documentos y el JSON.
4. El JSON es válido y usa identificadores estables.
5. El inventario de pantallas distingue pantallas reales de archivos y componentes.
6. Las rutas y transiciones tienen evidencia y estado de verificación.
7. Los diagramas coinciden con las tablas.
8. Las incertidumbres están registradas.
9. Las diferencias con `MAPA-NAVEGACION`/`PANTALLAS` están registradas y marcadas como `pending`.
10. La salida indica explícitamente que `navigation-map` debe crear o reconciliar el mapa.
11. Las etapas posteriores afectadas están marcadas solo cuando el cambio fue confirmado.
12. No se incluyeron casos de uso, tareas, pruebas ni recomendaciones.
13. El análisis está en `pending_approval` y no se presenta como evaluación de usabilidad.

## Errores posibles

| Error | Causa | Solución |
|-------|-------|----------|
| Snapshot ausente | Se analizó una carpeta sin pasar por intake | Ejecutar `/descargar-prototipo` y usar `fuente/SNAPSHOT-PROTO-NNN/contenido/` |
| Candidato tratado como evidencia | Se usó el inventario como si fuera `ANALISIS-PROTO` | Confirmar cada pantalla, ruta y componente en el código |
| Pantalla inventada | Se dedujo de un nombre de archivo | Verificar que exista una vista real |
| Ruta como pantalla | Se confundió el router con la interfaz | Separar rutas de pantallas |
| Componente como pantalla | Se tomó un componente reutilizable por una vista | Mapear a la pantalla que lo contiene |
| JSON inválido | Se editó manualmente sin validar | Validar con un parser |
| Diagrama desactualizado | No se sincronizó con las tablas | Regenerar desde las transiciones |
| Análisis sin entrega | Se guardó la salida y se detuvo el flujo | Ejecutar `/actualizar-navegacion` para reconciliar el mapa |
| `ANALISIS-PROTO` sobrescrito | Se reutilizó el ID para otro snapshot | Crear un nuevo `ANALISIS-PROTO` |
| Evaluación prematura | Se planificó sin verificar la estructura | Completar y aprobar `ANALISIS-PROTO` y `MAPA-NAVEGACION` antes de evaluar |
| Análisis convertido en rediseño | Se añadieron recomendaciones | Eliminarlas; ANALISIS-PROTO solo describe |

## Comportamiento cuando falta evidencia

1. No inventar la estructura.
2. Identificar qué fuente falta: snapshot, contenido, rutas, diseño o confirmación humana.
3. Si falta el snapshot, ejecutar `/descargar-prototipo` antes de continuar.
4. Registrar la limitación en `07-uncertainties.md` y en `ANALISIS-PROTO-NNN.md`.
5. Mantener `analysis_status: partial` o `failed` según corresponda.
6. No aprobar el análisis como completo.
7. Solicitar acceso a la fuente o confirmación humana.

## Trazabilidad

- **Origen:** `SNAPSHOT-PROTO-NNN`, `PROTOTIPO-NNN`, `INSTRUCCION-PROTO-NNN`, `PANTALLAS-NNN`, `MAPA-NAVEGACION-NNN`, fuente descargada.
- **Destino:** `ANALISIS-PROTO-NNN` aprobado, `PROTOTIPO-NNN` observado, tabla de diferencias para `navigation-map`, `ITERACION-NNN` si aplica.
- **Handoff:** `navigation-map` es la única skill que decide y escribe `MAPA-NAVEGACION`/`PANTALLAS`.

## Aprobación

| Revisor | Rol | Criterio |
|---------|-----|----------|
| Diseñador/Investigador UX | Principal | Fidelidad estructural, trazabilidad y diferencias registradas |
| Evaluador/Investigador UX | Secundario | Utilidad para tareas y evaluación; límites declarados |

Una ausencia de revisor no se completa con nombres inventados. Se registra como pendiente.

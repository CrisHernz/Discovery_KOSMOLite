---
name: design-walkthrough
metadata:
  framework_stage: design
  human_centered_activity: design_solution
description: Procesa el recorrido y dictado del diseño realizado en Figma Design; produce DICTADO-DISENO con pantallas, rutas, estados, componentes, decisiones y escenarios de prueba, y alimenta MAPA-NAVEGACION y PLAN-PRUEBA. Úsalo después del diseño en Figma Design y antes de la evaluación.
---

# Recorrido y dictado del diseño

Convierte el recorrido narrado del diseño en Figma Design en un artefacto estructurado, trazable y verificable. El `DICTADO-DISENO` es la fuente de estructura del diseño real: no es el prompt maestro, no es una evaluación de usabilidad y no sustituye la observación con usuarios.

## Propósito

- Capturar lo que el diseño **realmente** contiene después de haber sido creado en Figma Design.
- Devolver al flujo la información necesaria para actualizar `MAPA-NAVEGACION`, `PLAN-PRUEBA` y `TAREA-PRUEBA`.
- Distinguir entre lo observado en Figma, lo narrado por la persona diseñadora, lo inferido y lo no verificable.
- Evitar que el prompt maestro se confunda con el diseño o que el mapa se construya desde supuestos.

## Cuándo utilizar

- Después de que una persona diseñadora terminó el diseño en Figma Design.
- Después de registrar el `PROTOTIPO` con `external_tool: figma_design`.
- Antes de actualizar `MAPA-NAVEGACION` con la estructura real.
- Antes de ajustar `PLAN-PRUEBA` y `TAREA-PRUEBA` para la evaluación.
- Después de un `CAMBIO-DISENO` aplicado en Figma Design, cuando se necesita un nuevo recorrido.
- No se usa para analizar exports de Figma Make; para ese flujo legado existen `prototype-intake` y `prototype-analysis`.

## Actividad de DCU relacionada

**Producir soluciones de diseño** — documentar la estructura del diseño realizado y preparar su evaluación.

## Diferencia entre prompt maestro, diseño y dictado

| Elemento | Qué es | Qué no es |
|----------|--------|-----------|
| `INSTRUCCION-PROTO` (prompt maestro) | Idea, brief y criterios para orientar el diseño | El diseño final, una pantalla o una previsualización |
| Figma Design | Herramienta donde una persona diseña pantallas, estados y prototipo | Un generador automático de diseño |
| `PROTOTIPO` | Registro del diseño realizado y su referencia externa | Una prueba de usabilidad |
| `DICTADO-DISENO` | Lectura estructurada del recorrido del diseño real | Una evaluación de usabilidad o una fuente de requisitos inventados |
| `MAPA-NAVEGACION` | Mapa de nodos y transiciones del diseño | Una lista de deseos o rutas no verificadas |
| `PLAN-PRUEBA` | Plan de evaluación ajustado al diseño real | Una afirmación de que el diseño funciona |

## Entradas obligatorias

- `PROTOTIPO-NNN` registrado, con `external_tool: figma_design` y referencia a Figma Design.
- `INSTRUCCION-PROTO-NNN` aprobada o en revisión, como contexto del diseño esperado.
- `PANTALLAS-NNN` aprobada o en revisión, como diseño propuesto.
- `MAPA-NAVEGACION-NNN` propuesto, si existe.
- `FUNDAMENTOS-NNN`, cuando el recorrido incluya decisiones visuales.
- Dictado, transcripción o notas del recorrido en Figma Design.
- Confirmación humana de que el recorrido corresponde al diseño registrado.

## Entradas opcionales

- `CAMBIO-DISENO-NNN` que originó el diseño o la actualización.
- `ITERACION-NNN` cuando el recorrido se hace después de una evaluación.
- Enlaces a frames, prototipo o secciones específicas de Figma Design.
- Notas de la persona diseñadora sobre decisiones, restricciones o dudas.
- `PLAN-PRUEBA-NNN` anterior, si se está ajustando un plan existente.

## Precondiciones

1. El diseño existe en Figma Design y está registrado en `PROTOTIPO`.
2. La persona investigadora confirma que el diseño es el que se va a documentar.
3. El dictado o las notas cubren, como mínimo, el recorrido principal.
4. El `MAPA-NAVEGACION` propuesto está disponible o se puede crear después.
5. No se usa el prompt maestro como sustituto del recorrido.

Si falta una entrada obligatoria:
- No inventar pantallas, rutas, estados ni decisiones.
- Registrar la ausencia en `open_questions`.
- Mantener el `DICTADO-DISENO` en `draft`.
- No actualizar `MAPA-NAVEGACION` ni `PLAN-PRUEBA` como si el recorrido estuviera completo.

## Fuentes permitidas

- Diseño observado en Figma Design (documented).
- Dictado o notas de la persona diseñadora (documented).
- `PROTOTIPO`, `INSTRUCCION-PROTO`, `PANTALLAS`, `MAPA-NAVEGACION` y `FUNDAMENTOS` (inferred/documented).
- `CAMBIO-DISENO` e `ITERACION` (documented).
- Confirmación humana del recorrido (documented).
- NO se permiten inferencias del modelo como fuente primaria.
- NO se permite presentar una ruta narrada como ruta observada si no se vio en Figma Design.

## Procedimiento paso a paso

### 1. Verificar entradas

Comprobar que existen y son coherentes:
- `PROTOTIPO-NNN` con `external_tool: figma_design`.
- `INSTRUCCION-PROTO-NNN` y `PANTALLAS-NNN`.
- `MAPA-NAVEGACION-NNN` propuesto, si existe.
- Dictado o notas del recorrido.
- Confirmación humana de la fuente.

Si el `PROTOTIPO` sigue apuntando a Figma Make, no continuar: registrar que el flujo vigente requiere Figma Design o que se use el flujo legado.

### 2. Preparar el guion del recorrido

Antes de procesar, ordenar el recorrido por pantallas o frames:

1. Pantalla de entrada.
2. Recorrido principal.
3. Recorridos secundarios.
4. Rutas transversales.
5. Estados vacíos, de carga, error, éxito y confirmación.
6. Puntos de salida o retorno.

El guion no inventa pantallas: solo ordena lo que la persona diseñadora recorrió.

### 3. Capturar el dictado

Aceptar una de estas formas:
- Transcripción de voz del recorrido.
- Notas escritas de la persona diseñadora.
- Combinación de ambas.

Conservar la fuente y la fecha. Si la transcripción es automática, marcar que puede contener errores y no corregir citas literales sin señalarlo.

### 4. Extraer inventario de pantallas y estados

Para cada pantalla o frame:
- Nombre estable.
- Propósito.
- Punto de entrada y salida.
- Estados visibles: vacío, carga, error, éxito, confirmación, deshabilitado, etc.
- Componentes principales.
- Evidencia: `observed_in_figma`, `narrated`, `inferred` o `unverifiable`.
- Preguntas abiertas.

No confundir un componente con una pantalla. No crear pantallas que no aparezcan en el recorrido o en Figma Design.

### 5. Extraer navegación y transiciones

Para cada transición:
- Origen.
- Disparador.
- Destino.
- Condición.
- Tipo: principal, secundaria, transversal, retorno o condicional.
- Estado: `confirmed`, `inferred` o `pending`.
- Evidencia.
- Notas.

Distinguir entre lo que se observó en el prototipo de Figma Design y lo que la persona narró sin mostrarlo.

### 6. Extraer componentes y patrones

Registrar:
- Componentes reutilizables.
- Variantes.
- Patrones de interacción.
- Convenciones de contenido.
- Decisiones de accesibilidad visibles.
- Componentes que faltan o quedaron pendientes.

No crear un sistema de diseño ni tokens nuevos; eso pertenece a `FUNDAMENTOS`.

### 7. Extraer decisiones y diferencias

Registrar:
- Decisiones de diseño y su justificación.
- Diferencias entre `PANTALLAS`/`MAPA-NAVEGACION` y el diseño real.
- Elementos añadidos, eliminados o transformados.
- Restricciones técnicas o de contenido.
- Preguntas que requieren decisión humana.

Clasificar cada diferencia como:
- `match`: coincide con el diseño propuesto.
- `design_addition`: el diseño añadió algo no previsto.
- `design_missing`: el diseño no incluye algo propuesto.
- `divergence`: el diseño cambió algo de forma distinta.
- `unverifiable`: no se pudo confirmar en el recorrido.

### 8. Derivar escenarios de prueba

A partir del recorrido real, proponer escenarios que la evaluación puede usar:
- Tarea principal.
- Tareas secundarias.
- Rutas de error o recuperación.
- Estados vacíos y de carga.
- Puntos de fricción observados o narrados.
- Rutas que no se pueden probar porque no existen o no están verificadas.

No convertir un escenario propuesto en una tarea aprobada; el `@evaluador` decide el plan final.

### 9. Redactar `DICTADO-DISENO`

Usar la plantilla `templates/project/04-diseno/dictado-diseno/dictado-diseno.md`. Incluir:
- Identificación y fuente.
- Guion del recorrido.
- Inventario de pantallas y estados.
- Navegación y transiciones.
- Componentes y patrones.
- Decisiones de diseño.
- Diferencias con el diseño propuesto.
- Escenarios de prueba habilitados.
- Preguntas abiertas y puntos no verificables.
- Handoff a mapa y pruebas.

### 10. Handoff a `MAPA-NAVEGACION`

Entregar el `DICTADO-DISENO` a la skill `navigation-map`, que es la única dueña del mapa. Indicar:
- Nodos nuevos o modificados.
- Transiciones confirmadas, inferidas y pendientes.
- Diferencias que requieren decisión.
- Estado de verificación propuesto: `verified`, `partial` o `outdated`.

No actualizar `MAPA-NAVEGACION` desde esta skill.

### 11. Handoff a `PLAN-PRUEBA` y `TAREA-PRUEBA`

Entregar al `@evaluador`:
- Escenarios de prueba habilitados.
- Rutas verificadas y pendientes.
- Estados y componentes que deben observarse.
- Preguntas que el plan debe resolver.
- Limitaciones del recorrido.

El `@evaluador` decide el plan, las tareas y el protocolo. Esta skill no los aprueba.

### 12. Registrar trazabilidad y solicitar aprobación

- Vincular `DICTADO-DISENO` con `PROTOTIPO`, `INSTRUCCION-PROTO`, `PANTALLAS`, `MAPA-NAVEGACION`, `PLAN-PRUEBA` y `TAREA-PRUEBA`.
- Actualizar `_traceability/vinculos.json` y `_traceability/matriz-trazabilidad.md`.
- Solicitar aprobación humana.
- Marcar derivados afectados como `review_required`.

## Salidas

- `DICTADO-DISENO-NNN` en `04-diseno/dictado-diseno/`.
- Propuesta de actualización de `MAPA-NAVEGACION` (handoff, no escritura).
- Propuesta de ajuste de `PLAN-PRUEBA`/`TAREA-PRUEBA` (handoff, no aprobación).
- Registro de diferencias y preguntas abiertas.
- Actualización de trazabilidad.

## Plantilla

`templates/project/04-diseno/dictado-diseno/dictado-diseno.md`

## Criterios de aceptación

- El `DICTADO-DISENO` identifica la fuente de Figma Design y la fecha del recorrido.
- Cada pantalla tiene nombre estable, propósito, estados y evidencia.
- Cada transición tiene origen, disparador, destino, condición, estado y evidencia.
- Las diferencias con `PANTALLAS`/`MAPA-NAVEGACION` están clasificadas.
- Los escenarios de prueba se derivan del recorrido real, no de supuestos.
- Las preguntas abiertas y los puntos no verificables están declarados.
- El `DICTADO-DISENO` no se presenta como evaluación de usabilidad.
- El handoff a `navigation-map` y `@evaluador` es explícito.
- La trazabilidad está actualizada.

## Trazabilidad

- `PROTOTIPO` → `DICTADO-DISENO` (documenta el diseño real).
- `INSTRUCCION-PROTO` → `PROTOTIPO` (el prompt maestro orienta el diseño).
- `DICTADO-DISENO` → `MAPA-NAVEGACION` (verifica o actualiza rutas).
- `DICTADO-DISENO` → `PLAN-PRUEBA`/`TAREA-PRUEBA` (ajusta la evaluación).
- `CAMBIO-DISENO` → `PROTOTIPO` → `DICTADO-DISENO` (nuevo recorrido tras un cambio).
- Usa relation_types: `describes`, `documents`, `verifies`, `informs`, `affects`, `supersedes`, `reopens`.

## Aprobación

| Artefacto | Revisor principal | Revisor secundario |
|-----------|-------------------|--------------------|
| `DICTADO-DISENO` | Diseñador/Investigador UX | Evaluador/Investigador UX |

La aprobación humana es obligatoria antes de usar el `DICTADO-DISENO` como fuente del mapa o del plan de prueba.

## Restricciones

- **NO** diseña en Figma Design.
- **NO** genera pantallas, rutas, estados ni componentes.
- **NO** confunde el prompt maestro con el diseño.
- **NO** presenta el `DICTADO-DISENO` como evidencia de usabilidad.
- **NO** inventa rutas, pantallas o transiciones.
- **NO** actualiza `MAPA-NAVEGACION`; eso pertenece a `navigation-map`.
- **NO** aprueba `PLAN-PRUEBA` ni `TAREA-PRUEBA`; eso pertenece al `@evaluador`.
- **NO** crea requisitos, historias o necesidades desde el dictado.
- **NO** corrige citas literales sin señalarlo.
- **NO** usa el flujo legado de Figma Make como si fuera el vigente.

## Errores posibles

| Error | Corrección |
|-------|------------|
| El `PROTOTIPO` apunta a Figma Make | Detener el flujo vigente y usar el flujo legado o registrar un nuevo `PROTOTIPO` de Figma Design |
| El dictado no cubre el recorrido principal | Mantener el artefacto en `draft` y registrar la ausencia |
| Se confunde una ruta narrada con una observada | Cambiar la evidencia a `narrated` y declarar la incertidumbre |
| Se crean pantallas que no existen | Eliminarlas y registrar la pregunta abierta |
| Se actualiza el mapa desde esta skill | Revertir y delegar en `navigation-map` |
| Se presentan escenarios como tareas aprobadas | Reclasificarlos como propuestas para el `@evaluador` |

## Comportamiento cuando falta evidencia

1. No completar con supuestos.
2. Registrar `open_questions` y `unverifiable`.
3. Mantener el estado `draft`.
4. Informar qué falta para completar el recorrido.
5. No habilitar la actualización del mapa ni el plan de prueba como si estuvieran verificados.

## Handoff

- **A `navigation-map`:** nodos, transiciones, diferencias y estado de verificación propuesto.
- **A `@evaluador`:** escenarios de prueba, rutas verificadas/pendientes, estados y limitaciones.
- **A `@orquestador-dcu`:** estado del `DICTADO-DISENO`, dependencias y compuertas pendientes.
- **A `@diseniador`:** diferencias que requieren un `CAMBIO-DISENO` o una nueva versión de `PANTALLAS`.

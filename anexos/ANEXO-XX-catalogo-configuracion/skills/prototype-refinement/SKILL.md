---
name: prototype-refinement
metadata:
  framework_stage: design
  human_centered_activity: design_solution
description: Convierte una solicitud libre del usuario en un brief incremental para refinar el diseño en Figma Design (o, en el flujo legado, en Figma Make/Magic Patterns), usando la instrucción vigente. Registra el cambio en CAMBIO-DISENO y genera un INSTRUCCION-PROTO update. Úsalo en fase de diseño cuando ya existe una instrucción o diseño previo y se pide modificar, corregir, ampliar o continuar el diseño.
---

# Refinamiento de diseño

Transforma una orden escrita en lenguaje natural en una actualización clara, incremental y trazable para el diseño en Figma Design. En el flujo legado, el mismo procedimiento produce un prompt para Figma Make/Magic Patterns.

## Propósito

Permitir que el usuario escriba una solicitud libre en fase de diseño y obtener:

1. Un brief en Markdown listo para que una persona lo aplique en Figma Design.
2. Una redacción más clara, específica y verificable, sin cambiar la intención del usuario.
3. Un registro interno del cambio en `CAMBIO-DISENO-NNN`.
4. Una instrucción de actualización `INSTRUCCION-PROTO-NNN` con historial y trazabilidad.

El resultado debe permitir que el diseño existente se refine sin reconstruirlo. En el flujo vigente, la persona diseña en Figma Design; la IA no genera la pantalla ni sustituye el criterio visual humano. En el flujo legado, el brief se copia en Figma Make/Magic Patterns como prompt de actualización.

## Cuándo utilizar

- Existe una instrucción previa (`INSTRUCCION-PROTO-NNN`) o un diseño/prototipo registrado (`PROTOTIPO-NNN`).
- El usuario envía un texto pidiendo un cambio, ajuste, corrección o nueva iteración.
- Se trabaja en la etapa de diseño.
- Se necesita constancia del cambio y un brief listo para Figma Design (o un prompt para el flujo legado).

No usar para la creación inicial del diseño. Para eso existe la skill `figma-context` en modo `create`.

## Entradas

### Obligatorias

- **Solicitud libre del usuario**, transcrita literalmente.
- **Instrucción vigente** (`INSTRUCCION-PROTO-NNN`) o la última instrucción aprobada.
- **Diseño objetivo** (`PROTOTIPO-NNN`) o referencia externa del diseño/prototipo.
- **Pantallas** (`PANTALLAS-NNN`) y **fundamentos** (`FUNDAMENTOS-NNN`) cuando el cambio los afecte.

### Opcionales

- Cambio de diseño existente (`CAMBIO-DISENO-NNN`).
- Recorrido y dictado (`DICTADO-DISENO-NNN`) del diseño actual.
- Evidencia de evaluación (`SESION-PRUEBA-NNN`, `EVAL-HEURISTICA-NNN`, `RECOMENDACION-NNN`).
- Capturas, enlaces o comentarios del usuario.
- Confirmación humana sobre el estado actual del diseño en Figma Design.

## Herramienta objetivo

- **Por defecto:** `figma_design` (flujo vigente).
- **Legado:** `figma_make` o `magic_patterns` solo si el usuario o la instrucción vigente lo indican.
- El bloque copiable no debe mencionar el repositorio, IDs internos ni herramientas que no correspondan.
- Si el usuario no indica herramienta, respetar `target_tool` de la instrucción vigente; si no existe, asumir Figma Design y registrarlo.
- En el flujo vigente, el bloque es un **brief de diseño para una persona**. En el flujo legado, es un **prompt de actualización para una herramienta generativa**.

## Principios de redacción

1. **Preservar antes de cambiar.** Todo lo que el usuario no pidió modificar se declara como preservado.
2. **Mejorar la redacción sin cambiar la intención.** Convertir expresiones vagas en comportamientos observables, sin agregar requisitos.
3. **Cambios incrementales.** No reconstruir el diseño ni repetir el contexto completo.
4. **Especificidad.** Cada cambio debe indicar pantalla, elemento, comportamiento esperado y criterio de aceptación.
5. **No inventar.** Si falta información, registrar una pregunta o un supuesto explícito; nunca completar datos, reglas o pantallas.
6. **Trazabilidad.** Toda solicitud genera `CAMBIO-DISENO` y `INSTRUCCION-PROTO` en estado borrador o propuesto.
7. **Aprobación humana.** El brief se entrega como borrador; no se marca como aplicado ni verificado.
8. **Diseño humano en el flujo vigente.** El brief orienta a la persona que diseña en Figma Design; no se presenta como una pantalla generada.

## Procedimiento

### 1. Localizar el estado actual

Leer, en este orden:

1. La última instrucción `INSTRUCCION-PROTO-NNN`.
2. El registro `PROTOTIPO-NNN` y su referencia externa.
3. `PANTALLAS-NNN` y `FUNDAMENTOS-NNN` si el cambio afecta pantallas o sistema visual.
4. `CAMBIO-DISENO-NNN` si ya existe una solicitud relacionada.
5. `DICTADO-DISENO-NNN` si existe un recorrido del diseño actual.

Extraer sin copiar IDs al bloque:

- Nombre del producto y objetivo del diseño.
- Pantallas existentes y nombres estables.
- Estados, flujos y comportamientos que deben conservarse.
- Reglas visuales y de accesibilidad relevantes.
- Diferencias ya documentadas entre el diseño esperado y el diseño real.

### 2. Interpretar la solicitud

Separar:

- **Intención:** qué quiere lograr el usuario.
- **Alcance:** pantallas, flujos o elementos afectados.
- **Preservación:** qué no debe cambiar.
- **Ambigüedades:** información faltante o contradictoria.
- **Criterios de aceptación:** cómo se sabrá que el cambio está bien hecho.

Si una ambigüedad impide redactar un cambio verificable:

- Formular una sola pregunta concreta.
- No inventar la respuesta.
- Mantener el resultado en borrador.

### 3. Registrar el cambio

Crear o actualizar `CAMBIO-DISENO-NNN` con:

- Solicitud original del usuario, literal.
- Interpretación normalizada.
- Pantallas afectadas.
- Elementos preservados.
- Acciones prohibidas.
- Criterios de verificación.
- Estado `proposed` o `pending_approval`.

El `CAMBIO-DISENO` es la constancia del cambio. No omitirlo aunque el usuario pida rapidez.

### 4. Crear la instrucción de actualización

Crear `INSTRUCCION-PROTO-NNN` con:

- `operation_mode: update`
- `target_tool: figma_design` (o el registrado en la instrucción vigente)
- `related_change: CAMBIO-DISENO-NNN`
- `supersedes: INSTRUCCION-PROTO-NNN` de la instrucción anterior
- `source_prototype_id` y versión si existe
- Estado `draft`

No sobrescribir una instrucción aprobada. Crear una nueva versión.

### 5. Redactar el bloque copiable

Usar esta estructura para el flujo vigente:

```text
--- COPIAR DESDE AQUÍ ---

# Refinamiento de diseño en Figma Design — [título breve]

Trabaja sobre el diseño existente de [producto] en Figma Design. No lo reconstruyas ni crees una versión nueva.

## 1. Estado actual que debes conservar

- [Pantalla o flujo]: [comportamiento actual relevante]
- [Elemento]: [estado, contenido o interacción que se mantiene]

## 2. Cambios solicitados

1. **[Pantalla o flujo]:** [cambio concreto]. [Comportamiento esperado].
2. **[Pantalla o flujo]:** [cambio concreto]. [Comportamiento esperado].

## 3. Dónde aplicarlo

- [Pantalla, sección o componente en lenguaje natural]
- [Alcance exacto del cambio]

## 4. Comportamiento esperado

- [Qué debe ocurrir después del cambio]
- [Estados, validaciones, mensajes o transiciones]

## 5. Qué no debes cambiar

- [Pantallas, flujos, textos o estilos que se conservan]
- [Comportamientos fuera del alcance]

## 6. Criterios de aceptación

- [ ] [Criterio observable 1]
- [ ] [Criterio observable 2]
- [ ] Los elementos preservados siguen funcionando igual.

## 7. Entrega

- Actualiza solo lo indicado.
- Conserva la navegación, los datos y los estados existentes.
- Al terminar, resume qué cambiaste y qué conservaste.

--- FIN ---
```

En el flujo legado, cambiar el título y la primera frase por:

```text
# Actualización del prototipo en Figma Make/Magic Patterns — [título breve]

Trabaja sobre el prototipo existente de [producto] en Figma Make/Magic Patterns. No lo reconstruyas ni crees una versión nueva.
```

Reglas del bloque:

- No incluir IDs internos (`INSTRUCCION-PROTO-`, `PANTALLAS-`, `FUNDAMENTOS-`, `CAMBIO-DISENO-`, `PROTOTIPO-`, `HISTORIA-`, etc.).
- No incluir rutas del repositorio.
- No pedir reconstrucción ni aplicación completa.
- No mencionar una herramienta distinta de la registrada en `target_tool`.
- No agregar funcionalidades no solicitadas.
- Cada cambio debe ser comprobable por una persona.

### 6. Redactar el registro interno

Después de `--- FIN ---`, agregar una sección `NO COPIAR` con:

- Solicitud original.
- Interpretación y supuestos.
- Pantallas afectadas y preservadas.
- `CAMBIO-DISENO-NNN` y `INSTRUCCION-PROTO-NNN`.
- Estado de aprobación.
- Verificación pendiente.
- Preguntas abiertas.

### 7. Verificar antes de entregar

- ¿El bloque copiable está libre de IDs y rutas internas?
- ¿Cada cambio solicitado aparece una sola vez y con criterio de aceptación?
- ¿Lo no solicitado está declarado como preservado?
- ¿Se evita reconstruir el diseño?
- ¿La herramienta objetivo es Figma Design o, en el flujo legado, Figma Make/Magic Patterns?
- ¿El bloque está redactado para una persona que diseña en Figma Design, no para un generador?
- ¿El `CAMBIO-DISENO` y el `INSTRUCCION-PROTO` existen y están enlazados?
- ¿El resultado sigue en borrador y pendiente de aprobación?

### 8. Entregar

Devolver al usuario:

1. El bloque Markdown listo para copiar.
2. La ubicación del `CAMBIO-DISENO` y `INSTRUCCION-PROTO` generados.
3. Un resumen breve de interpretación y supuestos.
4. La aprobación pendiente y la verificación que falta.

En el flujo vigente, después de que la persona aplique el cambio en Figma Design, ejecutar `/procesar-dictado-diseno` para crear un `DICTADO-DISENO` nuevo y reconcilia `MAPA-NAVEGACION`/`PANTALLAS`. El cambio no se considera verificado solo porque se aplicó en Figma Design.

En el flujo legado, después de copiar el prompt en Figma Make/Magic Patterns y exportar el resultado, ejecutar `/descargar-prototipo` para crear un `SNAPSHOT-PROTO` nuevo, luego `/analizar-prototipo` para generar un `ANALISIS-PROTO` nuevo y `/actualizar-navegacion` para reconciliar `MAPA-NAVEGACION`/`PANTALLAS`.

## Salidas

- `04-diseno/figma-design/cambios/{CAMBIO-DISENO-NNN}.md`
- `04-diseno/figma-design/instrucciones/{INSTRUCCION-PROTO-NNN}.md`
- Actualización de `_traceability/vinculos.json` y `_traceability/matriz-trazabilidad.md`
- `ITERACION-NNN` si el cambio proviene de evaluación
- Brief Markdown para Figma Design (legado: prompt para Figma Make/Magic Patterns)
- `DICTADO-DISENO-NNN` nuevo tras la actualización humana en Figma Design
- En el flujo legado, `ANALISIS-PROTO-NNN` nuevo tras descargar el snapshot actualizado

## Plantillas

- `templates/project/04-diseno/figma-design/refinamientos/refinamiento-prototipo.md`
- `templates/project/04-diseno/figma-design/cambios/cambio-diseno.md`
- Legado: `templates/project/04-diseno/figma-make/refinamientos/refinamiento-prototipo.md`
- Legado: `templates/project/04-diseno/figma-make/cambios/cambio-diseno.md`

## Criterios de aceptación

1. El bloque es autocontenido y se puede aplicar directamente en Figma Design.
2. En el flujo legado, el prompt se puede pegar directamente en Figma Make/Magic Patterns.
3. No contiene IDs internos, rutas ni metadatos del repositorio.
4. Los cambios son incrementales, específicos y verificables.
5. Los elementos preservados están explícitos.
6. No se inventaron requisitos, datos ni pantallas.
7. Existe un `CAMBIO-DISENO` con la solicitud original y el análisis de impacto.
8. Existe un `INSTRUCCION-PROTO` update con `supersedes` y `related_change`.
9. La herramienta registrada en `target_tool` coincide con la solicitada o con la instrucción vigente.
10. El resultado queda en borrador y pendiente de aprobación.
11. No se afirma que el cambio fue aplicado o verificado.
12. En el flujo vigente, se planifica `DICTADO-DISENO` después de la actualización humana; no se usa `/descargar-prototipo`.

## Restricciones

1. NO reconstruir el diseño ni crear una aplicación nueva.
2. NO modificar pantallas, flujos o textos fuera del alcance.
3. NO incluir IDs internos en el bloque copiable.
4. NO usar vocabulario de Atomic Design.
5. NO inventar datos, reglas, pantallas o comportamientos.
6. NO cambiar la herramienta registrada sin solicitarlo.
7. NO sobrescribir instrucciones aprobadas.
8. NO marcar `applied` sin ejecución humana.
9. NO marcar `verified` sin confirmación humana.
10. NO omitir el registro `CAMBIO-DISENO` ni la trazabilidad.
11. NO presentar el brief como diseño generado en el flujo vigente.
12. NO usar `/descargar-prototipo` ni `/analizar-prototipo` en el flujo vigente; usar `/procesar-dictado-diseno`.

## Errores posibles

| Error | Causa | Solución |
|-------|-------|----------|
| Brief demasiado amplio | No se delimitó el alcance | Reducir a pantallas y cambios concretos |
| Reconstrucción del diseño | Se copió el contexto completo | Redactar solo el delta |
| IDs en el bloque | Se copió el registro interno | Depurar antes de entregar |
| Cambio no verificable | La solicitud era vaga | Convertirla en comportamiento observable o preguntar |
| Elementos preservados ausentes | No se analizó impacto | Listar explícitamente qué no cambia |
| Herramienta equivocada | Se reutilizó una instrucción de otra herramienta | Cambiar a la herramienta registrada y actualizar `target_tool` |
| Cambio sin constancia | Se omitió `CAMBIO-DISENO` | Crear el registro antes de entregar |
| Aplicación asumida | No hay evidencia humana | Mantener `pending_verification` |
| Flujo legado en Figma Design | Se usó `/descargar-prototipo` sin export | Usar `/procesar-dictado-diseno` y registrar `DICTADO-DISENO` |
| Brief tratado como generación | Se redactó para una IA generativa | Redactar para la persona que diseña en Figma Design |

## Comportamiento cuando falta evidencia

1. No inventar la decisión.
2. Identificar la información faltante.
3. Registrar una pregunta abierta.
4. Mantener `CAMBIO-DISENO` y `INSTRUCCION-PROTO` en borrador.
5. Marcar los supuestos como inferidos.
6. Solicitar confirmación humana antes de aprobar.

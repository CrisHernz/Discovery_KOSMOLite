---
name: screen-design
metadata:
  framework_stage: design
  human_centered_activity: design_solution
description: Investiga, propone y describe la distribución de pantallas, layout y componentes para aprobación humana. ISO Fase 3. Úsalo cuando existan Story Map, MVP y fundamentos visuales aprobados y se necesite definir las pantallas antes de las instrucciones de Figma Make/Magic Patterns.
---

# Screen Design

Investiga y propone cómo se distribuyen las pantallas y sus componentes, evalúa alternativas con buenas prácticas de usabilidad y produce la descripción aprobable que alimenta las instrucciones para Figma Make/Magic Patterns y la evaluación.

## Propósito

Definir el inventario de pantallas, su layout, jerarquía, contenido, estados e interacciones, con alternativas justificadas y trazables a historias, personas y journey maps.

## Cuándo utilizar

- Después de tener Story Map y MVP aprobados (`STORY-MAP-NNN`, `MVP`)
- Después de tener Personas y Journey Maps aprobados (`PERSONA-NNN`, `JOURNEY-NNN`)
- Después de tener fundamentos visuales aprobados (`FUNDAMENTOS-NNN`)
- Antes de crear o actualizar una instrucción para Figma Make/Magic Patterns (`INSTRUCCION-PROTO-NNN`)
- Antes de diseñar tareas de usabilidad (`TAREA-PRUEBA-NNN`) o evaluación heurística (`EVAL-HEURISTICA-NNN`)

## Actividad de DCU relacionada

**Proponer soluciones de diseño** — convertir requisitos e historias en una propuesta de pantallas evaluable y aprobable.

## Entradas obligatorias

- Personas aprobadas (`PERSONA-NNN`)
- Journey Maps aprobados (`JOURNEY-NNN`)
- Story Map y MVP aprobados (`STORY-MAP-NNN`, `MVP`)
- Fundamentos visuales aprobados (`FUNDAMENTOS-NNN`)
- Historias del MVP (`HISTORIA-NNN`)

## Entradas opcionales

- Oportunidades y necesidades (`OPORTUNIDAD-NNN`, `NECESIDAD-NNN`)
- Restricciones de marca, plataforma o tecnología
- Contexto de uso documentado
- Evidencias de investigación (`EVIDENCIA-NNN`, `HALLAZGO-NNN`, `INSIGHT-NNN`)

## Precondiciones

1. Personas aprobadas.
2. Journey Maps aprobados.
3. Story Map y corte MVP aprobados.
4. Fundamentos visuales aprobados.
5. Historias del MVP identificadas.

Si falta una entrada obligatoria:
- No inventar pantallas ni necesidades.
- Registrar la ausencia.
- Formular una pregunta pendiente para el PO o el investigador.
- Mantener el artefacto en `draft`.

## Fuentes permitidas

- Personas aprobadas (inferred)
- Journey Maps aprobados (inferred)
- Story Map, MVP y stories (inferred)
- Fundamentos visuales aprobados (inferred)
- Brief y restricciones (documented)
- WCAG 2.2 (regulated)
- Buenas prácticas de usabilidad reconocidas (documented)
- NO se permiten inferencias del modelo como fuente primaria

## Procedimiento paso a paso

### 1. Verificar estados de entrada

Comprobar que existen y están aprobados:
- Personas (`PERSONA-NNN`)
- Journey Maps (`JOURNEY-NNN`)
- Story Map y MVP (`STORY-MAP-NNN`, `MVP`)
- Fundamentos visuales (`FUNDAMENTOS-NNN`)

### 2. Extraer tareas y flujos

De Personas, Journey Maps y Story Map:
- Tareas principales y secundarias
- Fases del journey
- Puntos de dolor y oportunidades
- Metas de experiencia

### 3. Derivar el inventario de pantallas

Regla: cada historia del MVP debe estar cubierta por al menos una pantalla, o declararse fuera de alcance con justificación.

- Agrupar historias que comparten un objetivo.
- Separar pantallas cuando cambian persona, contexto, tarea o estado.
- Asignar un nombre estable a cada pantalla.
- Registrar la cobertura: historia → pantalla(s).

### 4. Proponer alternativas por pantalla

Para cada pantalla:
- Formular 2 o 3 alternativas de layout.
- Describir cada alternativa en lenguaje natural.
- Indicar ventajas, riesgos y supuestos.
- No proponer componentes atómicos ni implementación.

### 5. Evaluar alternativas con buenas prácticas

Evaluar cada alternativa contra:
- Jerarquía visual y foco de atención
- Grid, espaciado, alineación y comportamiento responsive
- Carga cognitiva y cantidad de decisiones por pantalla
- Formularios: agrupación, etiquetas, validación y recuperación de errores
- Navegación: orientación, retorno, puntos de salida
- Feedback y estados: default, loading, empty, error, success, disabled
- Heurísticas de Nielsen: visibilidad del estado, control y libertad, prevención de errores, reconocimiento antes que recuerdo, consistencia, ayuda y documentación
- Accesibilidad WCAG 2.2 AA: contraste, foco, teclado, tamaño táctil, lectores de pantalla
- Contexto de uso y plataforma

### 6. Recomendar una alternativa

- Seleccionar una alternativa.
- Justificar con evidencia y buenas prácticas.
- Registrar la decisión como `DECISION-DISENO-NNN` cuando corresponda.
- Si ninguna alternativa es viable, registrar la pregunta abierta y no aprobar.

### 7. Redactar el artefacto PANTALLAS

Usar `templates/project/04-diseno/pantallas/pantalla.md` y completar por pantalla:
- Objetivo, historia(s), persona, fase del journey
- Entrada y salida
- Alternativas y decisión
- Layout, regiones y jerarquía
- Contenido y microcopy
- Componentes en lenguaje natural
- Estados
- Interacciones y validaciones
- Accesibilidad
- Criterios de aceptación

### 7.1 Derivar el mapa navegacional propuesto

Este paso aplica solo al modo **design_baseline**, cuando todavía no existe un prototipo exportado y analizado.

Antes de generar una instrucción para la herramienta de prototipado:

1. Usar la skill `navigation-map` en modo propuesto.
2. Crear `04-diseno/mapa-navegacional/{MAPA-NAVEGACION-NNN}.md`.
3. Documentar punto de entrada, nodos, transiciones y retornos.
4. Trazar cada nodo a historia, pantalla y requisito.
5. Marcar las transiciones inferidas o pendientes como tales.
6. Solicitar aprobación humana.

Si ya existe un `SNAPSHOT-PROTO` con `ANALISIS-PROTO`, **no crear un mapa propuesto desde `PANTALLAS`**: el mapa se crea o reconcilia desde el prototipo con `/actualizar-navegacion` (modo `prototype_first` o `mixed`).

### 8. Verificar consistencia global

- Navegación y flujos entre pantallas.
- Ubicación y estilo de acciones primarias y secundarias.
- Terminología y tono de mensajes.
- Reglas de transición entre estados.
- Prevención, recuperación y lenguaje de errores.

### 9. Registrar verificaciones y preguntas pendientes

- Contrastes o tamaños sin verificar.
- Restricciones técnicas sin validar.
- Decisiones que dependen del PO o del investigador.

### 10. Solicitar aprobación

Cambiar estado a `pending_approval`:
- Diseñador/Investigador UX: coherencia visual, usabilidad y trazabilidad.
- Investigador: coherencia con el contexto del usuario.
- PO: alcance, prioridad y restricciones de marca.

### 11. Versionar resultados aprobados

- Si el artefacto está `approved`: no sobrescribir, crear nueva versión, registrar diferencias y marcar dependientes `review_required`.

## Salidas

- **Descripción de pantallas** en `04-diseno/pantallas/{PANTALLAS-NNN}.md`
- **Mapa navegacional propuesto** en `04-diseno/mapa-navegacional/{MAPA-NAVEGACION-NNN}.md` (skill `navigation-map`)
- **Decisiones de diseño** cuando corresponda (`DECISION-DISENO-NNN`)
- Actualizar `_traceability/vinculos.json` y `_traceability/matriz-trazabilidad.md`
- Insumo directo para `MAPA-NAVEGACION-NNN`, `INSTRUCCION-PROTO-NNN`, `TAREA-PRUEBA-NNN` y `EVAL-HEURISTICA-NNN`

## Plantillas utilizadas

- `templates/project/04-diseno/pantallas/pantalla.md`

## Criterios de aceptación

1. Cada historia del MVP está cubierta por una pantalla o declarada fuera de alcance.
2. Cada pantalla tiene nombre estable, objetivo, historia y persona.
3. Cada pantalla documenta 2-3 alternativas y una decisión justificada.
4. Layout, jerarquía, regiones y comportamiento responsive están definidos.
5. Contenido, microcopy y componentes están descritos en lenguaje natural.
6. Los estados default, loading, empty, error, success y disabled están definidos.
7. Interacciones y validaciones incluyen mensajes de error.
8. La accesibilidad WCAG 2.2 AA está especificada por pantalla.
9. Los criterios de aceptación son verificables.
10. No se usan IDs internos en el contenido copiable para Figma Make/Magic Patterns.
11. El artefacto tiene frontmatter completo y aprobación humana registrada o pendiente.
12. Existe un mapa navegacional propuesto (`MAPA-NAVEGACION-NNN`) antes de generar `INSTRUCCION-PROTO`.
13. El mapa navegacional distingue transiciones confirmadas, inferidas y pendientes.

## Trazabilidad

- **Origen:** Story Map (`STORY-MAP-NNN`), MVP (`MVP`), Personas (`PERSONA-NNN`), Journey Maps (`JOURNEY-NNN`), Fundamentos visuales (`FUNDAMENTOS-NNN`)
- **Destino:** Mapa navegacional (`MAPA-NAVEGACION-NNN`), Instrucción Figma Make/Magic Patterns (`INSTRUCCION-PROTO-NNN`), Prototipo (`PROTOTIPO-NNN`), Contexto estructural (`ANALISIS-PROTO-NNN`), Tareas (`TAREA-PRUEBA-NNN`), Evaluación heurística (`EVAL-HEURISTICA-NNN`), Recomendaciones (`RECOMENDACION-NNN`)

## Aprobación

1. **Diseñador/Investigador UX:** responsable principal de la propuesta y la usabilidad.
2. **Investigador UX:** verifica coherencia con necesidades y contexto.
3. **PO:** valida alcance, prioridad y restricciones de marca.
4. Una ausencia de PO no se completa con nombres inventados; registrar como pendiente o no aplicable.

## Protección de artefactos aprobados

```text
Si status = approved:
1. No sobrescribir.
2. Proponer una nueva versión.
3. Registrar el motivo del cambio.
4. Marcar dependencias afectadas como review_required.
5. Solicitar aprobación humana.
6. Aplicar solamente la versión aprobada.
```

## Restricciones

1. NO inventar historias, pantallas ni necesidades.
2. NO proponer componentes atómicos ni catálogos de Atomic Design.
3. NO definir implementación, librerías ni tecnología.
4. NO definir tokens nuevos; consumir `FUNDAMENTOS-NNN`.
5. NO sobrescribir aprobados.
6. NO omitir estados, accesibilidad ni criterios de aceptación.
7. NO usar un color como único indicador de información.
8. La accesibilidad prevalece sobre preferencias estéticas.
9. Requiere aprobación humana antes de generar `INSTRUCCION-PROTO`.
10. Los valores son `draft` hasta aprobación humana.

## Comportamiento cuando falta evidencia

1. **No inventar decisiones.** No generar pantallas sin fundamento en historias o necesidades.
2. **Identificar la entrada faltante.** Documentar qué artefacto de análisis o diseño no está disponible.
3. **Registrar pregunta abierta.** Agregar una entrada en "Preguntas pendientes".
4. **Mantener el artefacto en `draft`.** No cambiar a `pending_approval` hasta tener evidencia suficiente.
5. **Marcar la propuesta como inferida.** Usar `evidence_origin: inferred` e indicar las evidencias que la respaldan.
6. **Solicitar información o revisión humana.** Comunicar al PO o investigador la necesidad de más evidencia.

## Errores posibles

| Error | Causa | Solución |
|-------|-------|----------|
| Historia sin pantalla | No se verificó cobertura | Crear pantalla o declarar fuera de alcance |
| Alternativa única | Se presentó solo una propuesta | Formular 2-3 alternativas comparables |
| Estado faltante | No se documentaron estados | Agregar default/loading/empty/error/success/disabled |
| Accesibilidad omitida | No se especificó por pantalla | Completar WCAG 2.2 AA y foco |
| Componente atómico | Se usó vocabulario de Atomic Design | Reescribir en lenguaje natural |
| Token inventado | Se definió sin fuente | Consumir `FUNDAMENTOS-NNN` |
| Aprobación asumida | No se registró revisión humana | Mantener `pending_approval` |

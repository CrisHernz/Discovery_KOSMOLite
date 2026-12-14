---
name: figma-context
metadata:
  framework_stage: design
  human_centered_activity: design_solution
description: Crea el prompt maestro y las instrucciones de diseño trazables para Figma Design a partir de fundamentos visuales y pantallas aprobadas. ISO Fase 3. Úsalo cuando existan FUNDAMENTOS y PANTALLAS aprobados para orientar el diseño humano en Figma Design o una actualización selectiva.
---

# Prompt maestro y contexto de diseño

Crea y gestiona el **prompt maestro** (`INSTRUCCION-PROTO`) que orienta el diseño en Figma Design y los cambios de diseño que lo originan. El prompt maestro es una idea o brief de diseño, no el diseño final. El nombre histórico de la skill es `figma-context`; el artefacto `INSTRUCCION-PROTO` se conserva como identificador estable.

## Propósito

Generar un prompt maestro claro, copiable y trazable que permita a una persona diseñadora crear o actualizar el diseño en Figma Design con intención, alcance y criterios explícitos, sin depender de contexto maestro separado. El prompt no genera el diseño por sí mismo ni sustituye el trabajo de diseño.

## Cuándo utilizar

- Después de tener fundamentos visuales aprobados (`FUNDAMENTOS-NNN`)
- Después de tener pantallas aprobadas (`PANTALLAS-NNN`)
- Para generar el prompt maestro inicial `create`
- Para generar una instrucción `update` a partir de un `CAMBIO-DISENO` aprobado
- Cuando una evaluación produce recomendaciones que requieren cambio de diseño
- Cuando se necesita orientar el diseño en Figma Design antes del recorrido/dictado
- Para el flujo legado de Figma Make/Magic Patterns, cuando se requiera una previsualización generada

## Actividad de DCU relacionada

**Proponer soluciones de diseño** — orientar el diseño humano en Figma Design mediante un prompt maestro.

## Diferencia entre create y update

### `create`

- Se utiliza cuando todavía no existe un diseño objetivo en Figma Design.
- El prompt maestro contiene el bloque completo: rol, contexto mínimo, sistema visual, reglas globales, pantallas, navegación, accesibilidad, fuera de alcance y criterios de aceptación.
- No requiere `CAMBIO-DISENO`; los fundamentos y pantallas aprobados son suficientes.
- Una instrucción aprobada representa una versión inmutable; cada actualización genera una nueva versión.
- El resultado esperado no es una pantalla generada, sino un diseño humano en Figma Design que se documenta con `DICTADO-DISENO`.

### `update`

- Se utiliza cuando existe un diseño previamente registrado (`PROTOTIPO-NNN`) en Figma Design.
- Requiere `CAMBIO-DISENO` aprobado.
- Referencia la instrucción anterior mediante `supersedes`.
- El bloque copiable es incremental: qué modificar, qué conservar y qué no hacer.
- No repite el contexto completo ni solicita la reconstrucción del diseño.

## Refinamiento con texto libre

Cuando el usuario envíe una orden escrita para modificar o continuar el diseño, usa la skill `prototype-refinement`. Esa skill:

- Interpreta la solicitud literal.
- La convierte en un prompt incremental para Figma Design.
- Registra el cambio en `CAMBIO-DISENO-NNN`.
- Genera un `INSTRUCCION-PROTO-NNN` update con `supersedes`.
- Devuelve un Markdown listo para copiar y pegar.

Esta skill (`figma-context`) se reserva para la creación inicial y para mantener la coherencia del artefacto `INSTRUCCION-PROTO`.

## Después de crear el prompt maestro

El prompt maestro `create` no termina el ciclo. Después de entregarlo a la persona diseñadora:

1. La persona diseñadora crea el diseño en Figma Design usando el prompt maestro como idea y guía.
2. Registrar el diseño en `PROTOTIPO-NNN` con `external_tool: figma_design` y la referencia a Figma Design.
3. Realizar el recorrido y dictado del diseño en Figma Design.
4. Ejecutar `/procesar-dictado-diseno` para crear `DICTADO-DISENO-NNN` (skill `design-walkthrough`).
5. Reconciliar `MAPA-NAVEGACION-NNN` con el `DICTADO-DISENO` (skill `navigation-map`).
6. Ajustar `PLAN-PRUEBA` y `TAREA-PRUEBA` con el `DICTADO-DISENO` y el mapa actualizado (skill `usability-testing`).
7. Solo entonces ejecutar la evaluación.

Sin `DICTADO-DISENO` y `MAPA-NAVEGACION` en estado `approved`, la evaluación no se habilita en el flujo vigente.

### Flujo legado Figma Make/Magic Patterns

El flujo anterior se conserva como legado/opcional:

1. Copiar el prompt maestro en Figma Make/Magic Patterns.
2. Exportar el prototipo.
3. Ejecutar `/descargar-prototipo` para crear `SNAPSHOT-PROTO-NNN`.
4. Ejecutar `/analizar-prototipo` para producir `ANALISIS-PROTO-NNN`.
5. Reconciliar `MAPA-NAVEGACION-NNN` con `ANALISIS-PROTO`.
6. Planificar la evaluación.

En este flujo legado, la evaluación no se habilita sin `ANALISIS-PROTO` y `MAPA-NAVEGACION` en estado `approved`.

## Entradas obligatorias

### Para create

- Brief aprobado (`OBJETIVO-NNN`)
- Persona aprobada (`PERSONA-NNN`)
- Journey Map aprobado (`JOURNEY-NNN`)
- Story Map y MVP aprobados (`STORY-MAP-NNN`, `MVP`)
- Fundamentos visuales aprobados (`FUNDAMENTOS-NNN`)
- Pantallas aprobadas (`PANTALLAS-NNN`)
- Mapa navegacional aprobado o en revisión (`MAPA-NAVEGACION-NNN`)
- Destino del diseño: Figma Design

### Para update

- Prototipo de diseño registrado existente (`PROTOTIPO-NNN`) con `external_tool: figma_design`
- Cambio aprobado (`CAMBIO-DISENO-NNN`)
- Fundamentos o pantallas actualizados (si el cambio los afecta)
- `DICTADO-DISENO-NNN` del recorrido anterior, si existe

## Entradas opcionales

- Dirección visual (`DIRECCION-VISUAL-NNN`) y moodboard (`MOODBOARD-NNN`)
- Referencia externa del diseño (URL o ID de Figma Design)
- Confirmación humana de diseño o aplicación
- Notas del recorrido anterior (`DICTADO-DISENO-NNN`)

## Precondiciones

1. Fundamentos visuales aprobados.
2. Pantallas aprobadas.
3. Mapa navegacional propuesto y revisado (`MAPA-NAVEGACION-NNN`).
4. Para `update`: `CAMBIO-DISENO` aprobado y diseño registrado en Figma Design.
5. No existe contexto maestro separado: la instrucción es autocontenida.
6. El prompt maestro se usa como idea; el diseño se realiza en Figma Design.

Si falta una entrada obligatoria:
- No inventar.
- Registrar la ausencia.
- Formular una pregunta pendiente.
- Mantener la instrucción en `draft`.
- No generar una instrucción `approved`.

## Fuentes permitidas

- Fundamentos visuales aprobados (inferred)
- Pantallas aprobadas (inferred)
- Story Map, MVP y stories (inferred)
- Personas y Journey Maps (inferred)
- Cambio aprobado (documented)
- Confirmación humana (documented)
- NO se permiten inferencias del modelo como fuente primaria

## Procedimiento para `create`

### 1. Verificar entradas

Comprobar que existen y están aprobados:
- Brief (`OBJETIVO-NNN`)
- Persona (`PERSONA-NNN`)
- Journey Map (`JOURNEY-NNN`)
- Story Map (`STORY-MAP-NNN`)
- MVP (`MVP`)
- Fundamentos visuales (`FUNDAMENTOS-NNN`)
- Pantallas (`PANTALLAS-NNN`)
- Mapa navegacional (`MAPA-NAVEGACION-NNN`)

### 2. Extraer el contexto mínimo

- Objetivo del producto y problema que resuelve
- Persona principal y contexto de uso
- Escenario y recorrido
- Alcance exacto del MVP y elementos fuera de alcance
- Stories incluidas

### 3. Extraer el sistema visual

De `FUNDAMENTOS-NNN`, sin incluir IDs:
- Colores y sus roles
- Tipografía y escala
- Espaciado, radios, sombras y tamaño mínimo de interacción
- Reglas de accesibilidad

### 4. Extraer las pantallas

De `PANTALLAS-NNN`, por pantalla:
- Nombre estable, objetivo y layout
- Jerarquía, regiones y contenido
- Componentes descritos en lenguaje natural
- Estados e interacciones
- Accesibilidad y criterios de aceptación

### 4.1 Extraer la navegación

De `MAPA-NAVEGACION-NNN`, sin incluir IDs:
- Punto de entrada y rutas principales
- Transiciones y retornos documentados
- Rutas transversales y protegidas
- Rutas inferidas o no verificadas, marcadas como tales

No agregar rutas que no estén en `MAPA-NAVEGACION-NNN`; si faltan, registrar la ambigüedad.

### 5. Redactar el bloque copiable

Usar `templates/project/04-diseno/figma-design/instrucciones/prompt-maestro.md` (flujo vigente) o `templates/project/04-diseno/figma-make/instrucciones/instruccion-figma-make.md` (legado):
- Delimitar con `--- COPIAR DESDE AQUÍ ---` y `--- FIN ---`
- Incluir las 10 secciones del bloque copiable
- No incluir IDs internos (`PANTALLAS-`, `FUNDAMENTOS-`, `MAPA-NAVEGACION-`, `HISTORIA-`, `STORY-MAP-`, `MVP`)
- Describir componentes en lenguaje natural, sin vocabulario de Atomic Design
- Ser específico y claro: la persona diseñadora conoce el producto, pero no el repositorio

### 6. Redactar el registro interno

Después de `NO COPIAR`:
- Trazabilidad con `FUNDAMENTOS`, `PANTALLAS`, `MAPA-NAVEGACION`, `STORY-MAP`, `MVP`, `OBJETIVO`, `PERSONA`, `JOURNEY`, `DIRECCION-VISUAL`, `MOODBOARD`
- Reglas de operación
- Registro de copia
- Verificación antes de aprobar

### 7. Verificar consistencia

- ¿Cada pantalla de `PANTALLAS-NNN` está representada?
- ¿La navegación coincide con `MAPA-NAVEGACION-NNN` sin incluir IDs en el bloque copiable?
- ¿Los valores visuales coinciden con `FUNDAMENTOS-NNN`?
- ¿El bloque copiable está libre de IDs internos y de vocabulario atómico?
- ¿Los estados y criterios de aceptación están completos?

### 8. Solicitar aprobación

Cambiar estado a `pending_approval`:
- Diseñador/Investigador UX: exactitud y autocontención
- PO: solo si cambia el alcance

### 9. Versionar

- Si la instrucción está `approved`: no sobrescribir, crear una nueva versión con `supersedes`.

## Procedimiento para `update`

1. Verificar que el `CAMBIO-DISENO-NNN` está aprobado y que existe `PROTOTIPO-NNN`.
2. Identificar qué pantallas o fundamentos cambian.
3. Redactar el bloque incremental: qué modificar, qué conservar y qué no tocar.
4. No solicitar reconstrucción del prototipo ni repetir el contexto completo.
5. Verificar que cada cambio esté respaldado por el `CAMBIO-DISENO`.
6. Solicitar aprobación y versionar con `supersedes`.

## Salidas

- **Prompt maestro** en `04-diseno/figma-design/instrucciones/{INSTRUCCION-PROTO-NNN}.md` (flujo vigente) o `04-diseno/figma-make/instrucciones/{INSTRUCCION-PROTO-NNN}.md` (legado)
- **Cambio de diseño** en `04-diseno/figma-design/cambios/{CAMBIO-DISENO-NNN}.md` (flujo vigente) o `04-diseno/figma-make/cambios/{CAMBIO-DISENO-NNN}.md` (legado)
- Actualizar `_traceability/vinculos.json` y `_traceability/matriz-trazabilidad.md`
- Si el cambio proviene de evaluación, registrar `ITERACION-NNN`

## Plantillas utilizadas

- `templates/project/04-diseno/figma-design/instrucciones/prompt-maestro.md`
- `templates/project/04-diseno/figma-design/cambios/cambio-diseno.md`
- `templates/project/04-diseno/figma-make/instrucciones/instruccion-figma-make.md` (legado)
- `templates/project/04-diseno/figma-make/cambios/cambio-diseno.md` (legado)

## Criterios de aceptación

1. El bloque copiable está delimitado y es autocontenido.
2. El bloque copiable no contiene IDs internos ni vocabulario de Atomic Design.
3. Las pantallas coinciden con `PANTALLAS-NNN`.
4. La navegación coincide con `MAPA-NAVEGACION-NNN` y está libre de IDs internos en el bloque copiable.
5. Los valores visuales coinciden con `FUNDAMENTOS-NNN`.
6. Los estados, flujos y criterios de aceptación están completos.
7. El modo de operación corresponde (`create`/`update`).
8. Si es `update`, existe `CAMBIO-DISENO` aprobado y el bloque es incremental.
9. El prompt maestro se distingue explícitamente del diseño y no se presenta como una pantalla generada.
10. La instrucción no promete integración automática con el repositorio.
11. No se inventan datos, pantallas ni comportamientos.
12. La aprobación humana está registrada o pendiente.

## Trazabilidad

- **Origen:** Fundamentos visuales (`FUNDAMENTOS-NNN`), Pantallas (`PANTALLAS-NNN`), Mapa navegacional (`MAPA-NAVEGACION-NNN`), Story Map/MVP, Personas, Journey Maps
- **Destino:** Prototipo de diseño (`PROTOTIPO-NNN`), Recorrido/dictado (`DICTADO-DISENO-NNN`), Mapa navegacional verificado (`MAPA-NAVEGACION-NNN`), Evaluación (`PLAN-PRUEBA`/`EVAL-HEURISTICA`), Iteración (`ITERACION-NNN`)
- **Legado:** `SNAPSHOT-PROTO-NNN` y `ANALISIS-PROTO-NNN` para exports de Figma Make/Magic Patterns

## Aprobación

1. **Diseñador/Investigador UX:** responsable principal; verifica exactitud y autocontención.
2. **PO:** solo cuando el cambio altera alcance, prioridad o marca.
3. Una ausencia de PO no se completa con nombres inventados; registrar como pendiente o no aplicable.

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

1. NO crear ni usar `FCTX` o `FHIST`: la instrucción es autocontenida.
2. NO crear ni usar `CINV`, `ACAT`, `ATOM`, `MOL`, `ORG`, `TMPL`, `PAGE` o `SCM`.
3. NO incluir IDs internos en el bloque copiable.
4. NO inventar pantallas, datos ni comportamientos.
5. NO prometer integración automática con el repositorio.
6. NO confundir el prompt maestro con el diseño final ni presentarlo como una pantalla generada.
7. NO confirmar que Figma Design aplicó cambios sin evidencia humana.
8. NO confirmar que Figma Make/Magic Patterns aplicó cambios sin evidencia humana en el flujo legado.
9. NO aplicar `update` sin `CAMBIO-DISENO` aprobado.
10. NO sobrescribir instrucciones aprobadas.
11. `applied` no equivale a `verified`.
12. Requiere aprobación humana antes de entregar el prompt maestro.
13. En el flujo vigente, no se inicia la evaluación sin `DICTADO-DISENO` y `MAPA-NAVEGACION` en estado `approved`.
14. En el flujo legado, no se inicia la evaluación sin `ANALISIS-PROTO` y `MAPA-NAVEGACION` en estado `approved`.
15. Una ruta confirmada en el diseño no equivale a un flujo validado con usuarios.

## Comportamiento cuando falta evidencia

1. **No inventar decisiones.**
2. **Identificar la entrada faltante.**
3. **Registrar pregunta abierta.**
4. **Mantener la instrucción en `draft`.**
5. **Marcar la propuesta como inferida.** Usar `evidence_origin: inferred` e indicar las evidencias que la respaldan.
6. **Solicitar información o revisión humana.**

## Errores posibles

| Error | Causa | Solución |
|-------|-------|----------|
| IDs en el bloque copiable | Se copió el registro interno | Depurar el bloque antes de aprobar |
| Contexto incompleto | No se cubrieron todas las pantallas | Revisar `PANTALLAS-NNN` sección por sección |
| Valores desactualizados | No se releyó `FUNDAMENTOS-NNN` | Actualizar desde los fundamentos aprobados |
| Update con reconstrucción | Se repitió el contexto completo | Redactar bloque incremental |
| Update sin CAMBIO-DISENO | No se verificó aprobación | Solicitar o esperar el `CAMBIO-DISENO` |
| Atomic reintroducido | Se usó vocabulario de componentes atómicos | Reescribir en lenguaje natural |
| Aplicación asumida | No hay evidencia humana | Registrar `pending_verification` |
| Prompt maestro tratado como diseño | Se presentó el bloque como si fuera la pantalla final | Aclarar que es una idea; el diseño se realiza en Figma Design |
| Diseño sin dictado | Se diseñó en Figma Design pero no se documentó el recorrido | Ejecutar `/procesar-dictado-diseno` antes de actualizar el mapa y las pruebas |

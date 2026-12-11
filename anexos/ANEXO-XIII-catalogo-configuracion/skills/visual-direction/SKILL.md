---
name: visual-direction
metadata:
  framework_stage: design
  human_centered_activity: design_solution
description: Crea direcciones visuales trazables desde artefactos aprobados de análisis. ISO Fase 3. Úsalo cuando existan Personas, Journey Maps y Story Map aprobados para definir la dirección visual del producto.
---

# Visual Direction

Crea direcciones visuales trazables que convierten evidencias de investigación en principios de diseño.

## Propósito

Definir qué debe comunicar visual y emocionalmente el producto a las Personas objetivo, en qué contexto y con qué restricciones.

## Cuándo utilizar

- Después de tener al menos una Persona aprobada
- Después de tener Journey Map aprobado
- Después de tener Story Map y corte MVP aprobados
- Antes de crear moodboards

## Actividad de DCU relacionada

**Proponer soluciones de diseño** — convertir requisitos de usuario en principios visuales trazables.

## Entradas obligatorias

- Al menos una Persona aprobada (`PERSONA-NNN`)
- Journey Map aprobado (`JOURNEY-NNN`)
- Story Map y corte MVP aprobados (`STORY-MAP-NNN`, `MVP`)
- Oportunidades aprobadas (`OPORTUNIDAD-NNN`)
- Brief disponible (`OBJETIVO-NNN`)

## Entradas opcionales

- Restricciones de marca existentes
- Restricciones tecnológicas conocidas
- Contexto de uso documentado

## Precondiciones

1. Al menos una Persona aprobada
2. Journey Map aprobado
3. Story Map y corte MVP aprobados
4. Brief disponible
5. Restricciones conocidas registradas

Si falta una entrada obligatoria:
- No inventar
- Registrar la ausencia
- Formular una pregunta pendiente
- Mantener el artefacto en `draft`

## Fuentes permitidas

- Personas aprobadas (inferred)
- Journey Maps aprobados (inferred)
- Oportunidades (inferred)
- Brief (documented)
- Restricciones de marca (documented)
- NO se permiten inferencias del modelo como fuente primaria

## Procedimiento paso a paso

### 1. Verificar estados de entrada

Comprobar que existen y están aprobados:
- Al menos una Persona (`PERSONA-NNN`)
- Journey Map (`JOURNEY-NNN`)
- Story Map (`STORY-MAP-NNN`)
- MVP (`MVP`)

### 2. Extraer metas de experiencia y contexto

De cada Persona aprobada:
- Metas de experiencia
- Contexto de uso
- Comportamiento digital
- Plataformas
- Condiciones de accesibilidad

### 3. Identificar momentos emocionalmente relevantes

Del Journey Map:
- Emociones por fase (escala -5 a +5)
- Pain points por fase
- Momentos de verdad

### 4. Identificar restricciones

- Restricciones de marca
- Restricciones tecnológicas
- Restricciones de accesibilidad
- Restricciones de plataforma

### 5. Proponer percepciones y emociones deseadas

Para cada fase relevante del Journey:
- Qué debería percibir el usuario
- Qué emoción debe evocar el producto
- Por qué (vincular con evidencia)

### 6. Proponer principios visuales

Cada principio debe incluir:
- `decision_id`: `DECISION-DISENO-{NNN}`
- `statement`: enunciado del principio
- `justification`: por qué este principio
- `derived_from`: fuentes de las que se deriva
- `applicable_to`: dónde aplica
- `status`: `proposed`

### 7. Vincular cada decisión con sus fuentes

Para cada principio:
- Identificar Persona de origen
- Identificar fase del Journey de origen
- Identificar oportunidad de origen
- Identificar story del MVP relacionada

### 8. Identificar contradicciones

Buscar conflictos entre:
- Percepciones deseadas vs restricciones
- Principios visuales entre sí
- Emociones deseadas vs contexto de uso

### 9. Documentar alternativas descartadas

Registrar cada alternativa considerada:
- Qué se descartó
- Por qué se descartó
- Qué fuente la respaldaba

### 10. Solicitar revisión

Cambiar estado a `pending_approval`:
- Diseñador/Investigador UX: coherencia metodológica
- PO: alineación con negocio y marca

### 11. Mantener `pending_approval` hasta decisión humana

No aprobar automáticamente.

## Salida

- **Dirección visual** en `04-diseno/direccion-visual/{DIRECCION-VISUAL-NNN}.md`
- Actualizar `_traceability/vinculos.json`

## Plantilla utilizada

`templates/project/04-diseno/direccion-visual/direccion-visual.md`

## Criterios de aceptación

1. Toda decisión visual tiene al menos una fuente de análisis
2. Las percepciones deseadas están vinculadas con Personas o Journey Maps
3. Los principios visuales tienen `decision_id` único
4. Las alternativas descartadas están documentadas
5. Las restricciones están registradas
6. No se agregan preferencias estéticas no investigadas
7. El artefacto tiene frontmatter completo
8. La aprobación humana está pendiente o registrada

## Trazabilidad

- **Origen:** Personas (`PERSONA-NNN`), Journey Maps (`JOURNEY-NNN`), Oportunidades (`OPORTUNIDAD-NNN`), Brief (`OBJETIVO-NNN`)
- **Destino:** Moodboards (`MOODBOARD-NNN`), Decisiones (`DECISION-DISENO-NNN`)

## Aprobación

El artefacto debe ser revisado por:
1. **Diseñador/Investigador UX:** valida coherencia metodológica
2. **PO:** valida alineación con negocio y marca, cuando corresponda

## Versionado

- Si el artefacto destino está `approved`:
  1. No sobrescribir
  2. Crear propuesta de nueva versión
  3. Registrar diferencias
  4. Identificar artefactos afectados
  5. Marcar dependencias `review_required`
  6. Solicitar aprobación
  7. Aplicar solamente la versión aprobada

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

## Comportamiento cuando falta evidencia

Si no hay suficiente evidencia para justificar una dirección visual:
1. Documentar la insuficiencia
2. Marcar campos como pendientes
3. Recomendar acciones para obtener más evidencia
4. No inventar percepciones o emociones

## Errores posibles

| Error | Causa | Solución |
|-------|-------|----------|
| Dirección sin Personas | Se creó antes de tener Personas aprobadas | Esperar a tener al menos una Persona aprobada |
| Principios sin fuente | Se inventaron sin evidencia | Vincular con al menos un artefacto de análisis |
| Percepciones inventadas | No hay evidencia de lo que el usuario percibe | Recopilar evidencia de investigación |
| Contradicciones no resueltas | Principios conflictivos | Identificar y documentar el conflicto |

## Restricciones

1. NO crear dirección visual sin Personas y Journey Map aprobados
2. NO inventar percepciones o emociones sin evidencia
3. NO agregar preferencias estéticas a la Persona
4. NO modificar Persona o Journey para acomodar una decisión visual
5. Requiere aprobación humana
6. Los valores son `draft` hasta aprobación humana

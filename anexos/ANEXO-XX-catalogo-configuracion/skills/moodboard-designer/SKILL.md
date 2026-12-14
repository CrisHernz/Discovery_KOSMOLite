---
name: moodboard-designer
metadata:
  framework_stage: design
  human_centered_activity: design_solution
description: Crea moodboards justificados con referencias trazables. ISO Fase 3. Úsalo cuando exista dirección visual aprobada para explorar y justificar referencias visuales.
---

# Moodboard Designer

Crea moodboards justificados con referencias visuales trazables vinculadas a Personas, Journey Maps y direcciones visuales.

## Propósito

Explorar y justificar referencias visuales que materialicen la dirección visual en un moodboard estructurado y trazable.

## Cuándo utilizar

- Después de tener dirección visual aprobada (`DIRECCION-VISUAL-NNN`)
- Para explorar referencias visuales antes de definir paleta y tipografía
- Cuando se necesite justificar decisiones visuales con referencias concretas

## Actividad de DCU relacionada

**Proponer soluciones de diseño** — explorar y justificar referencias visuales.

## Entradas obligatorias

- Dirección visual aprobada (`DIRECCION-VISUAL-NNN`)
- Personas relacionadas (`PERSONA-NNN`)
- Journey Map relacionado (`JOURNEY-NNN`)
- Metas de experiencia
- Emociones deseadas

## Entradas opcionales

- Oportunidades de diseño
- Restricciones de marca
- Referencias previas del proyecto

## Precondiciones

1. Dirección visual aprobada
2. Al menos una Persona identificada
3. Journey Map disponible

## Fuentes permitidas

- Dirección visual aprobada (inferred)
- Personas (inferred)
- Journey Maps (inferred)
- Referencias visuales externas (documented)
- NO se permiten inferencias del modelo como fuente primaria

## Procedimiento paso a paso

### 1. Verificar estados de entrada

Comprobar que existe dirección visual aprobada.

### 2. Definir concepto y palabras clave

Del moodboard:
- Concepto visual
- Descripción
- Palabras clave que lo caracterizan

### 3. Identificar Personas y metas

De las Personas aprobadas:
- Metas de experiencia
- Contexto de uso
- Plataformas

### 4. Identificar emociones deseadas

Del Journey Map:
- Emociones por fase
- Pain points relevantes
- Momentos de verdad

### 5. Buscar y documentar referencias

Para cada referencia:
- `reference_id`: `REF-{NNN}`
- `source_type`: url, image, document
- `source`: URL o descripción
- `author_or_owner`: autor conocido
- `license_or_usage_note`: licencia o nota de uso
- `accessed_at`: fecha de acceso
- `visual_element`: qué elemento visual se toma
- `reason_for_selection`: por qué se seleccionó
- `applicable_to`: a qué aplica
- `related_personas`: Personas relacionadas
- `related_experience_goals`: metas relacionadas
- `related_journey_phases`: fases relacionadas
- `status`: proposed

### 6. Definir direcciones preliminares

- Dirección cromática preliminar
- Dirección tipográfica preliminar
- Tipo de imágenes, iconografía o ilustración
- Composición y densidad visual

### 7. Identificar elementos a evitar

Documentar qué no debe aparecer:
- Elemento a evitar
- Razón (vinculada a evidencia)

### 8. Documentar alternativas descartadas

Para cada alternativa:
- Qué se descartó
- Por qué se descartó
- Referencia

### 9. Identificar riesgos de accesibilidad

Para cada riesgo:
- Riesgo
- Criterio afectado
- Mitigación propuesta

### 10. Solicitar revisión

Cambiar estado a `pending_approval`:
- Diseñador UX: elaboración y coherencia
- Investigador UX: trazabilidad con Personas y Journey
- PO: dirección de negocio o marca

## Salida

- **Moodboard** en `04-diseno/moodboards/{MOODBOARD-NNN}.md`
- Actualizar `_traceability/vinculos.json`

## Plantilla utilizada

`templates/project/04-diseno/moodboards/moodboard.md`

## Madurez del moodboard

| Estado | Descripción |
|--------|-------------|
| `exploratory` | Primer borrador, explorando referencias |
| `justified` | Referencias documentadas con justificación |
| `approved` | Aprobado por revisores humanos |

Estos valores representan madurez del moodboard, no reemplazan el estado general del artefacto.

## Criterios de aceptación

1. Cada referencia tiene `reference_id` único
2. Cada referencia tiene justificación vinculada a Persona o Journey
3. No se inventan autores, licencias o URLs
4. Se diferencia inspiración de copia
5. Se documenta qué elemento conceptual se toma
6. Las alternativas descartadas están documentadas
7. Los riesgos de accesibilidad están identificados
8. El artefacto tiene frontmatter completo
9. La aprobación humana está pendiente o registrada

## Trazabilidad

- **Origen:** Dirección visual (`DIRECCION-VISUAL-NNN`), Personas (`PERSONA-NNN`), Journey Maps (`JOURNEY-NNN`)
- **Destino:** Fundamentos visuales (`FUNDAMENTOS-NNN`), Decisiones (`DECISION-DISENO-NNN`)

## Aprobación

El artefacto debe ser revisado por:
1. **Diseñador UX:** responsabilidad de elaboración
2. **Investigador UX:** valida trazabilidad con Personas y Journey
3. **PO:** valida dirección de negocio o marca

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

## Manejo de referencias sin procedencia

Si la procedencia de una referencia es desconocida:
1. Indicar "Procedencia desconocida"
2. No inventar autor o licencia
3. Registrar que no se pudo verificar
4. Marcar como riesgo

## Comportamiento ante contradicciones

Si hay contradicciones entre referencias:
1. Documentar la contradicción
2. Identificar qué referencia prevalece y por qué
3. Registrar la decisión
4. Solicitar revisión humana

## Comportamiento cuando falta evidencia

Si no hay suficiente evidencia para justificar una referencia:
1. Documentar la insuficiencia
2. Marcar como exploratorio
3. Recomendar acciones para obtener más evidencia
4. No inventar referencias

## Errores posibles

| Error | Causa | Solución |
|-------|-------|----------|
| Referencia sin procedencia | No se verificó autor | Indicar "Procedencia desconocida" |
| Licencia inventada | No se verificó | Verificar y documentar |
| Referencia por tendencia | Se eligió por gusto, no por evidencia | Vincular con Persona o Journey |
| Moodboard como paleta | Se definieron colores definitivos | Mantener como dirección preliminar |

## Restricciones

1. NO inventar autores, licencias o URLs
2. NO elegir referencias únicamente por tendencia o gusto del modelo
3. NO convertir el moodboard en paleta o tokens definitivos
4. NO afirmar que genera automáticamente una composición gráfica
5. NO inventar rutas, URLs, autores ni licencias de composiciones visuales
6. Requiere aprobación humana
7. Los valores son `draft` hasta aprobación humana

## Composición visual

El moodboard puede incluir una composición visual adjunta o referenciada. Esta composición:

- **No reemplaza** referencias, procedencia, justificación ni decisiones documentadas en Markdown.
- **No es obligatorio** generar automáticamente una imagen durante el Cambio 2A.
- **Se registra** en el campo `visual_composition` del frontmatter.
- **Debe versionarse** junto con el moodboard cuando se apruebe.
- **No puede inventar** rutas, URLs, autores ni licencias.

Si no se proporciona una composición visual, el campo `available` permanece en `false` y `status` en `not_provided`.

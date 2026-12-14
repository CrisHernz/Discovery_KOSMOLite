---
artifact_id: "MOOD-001"
artifact_type: "moodboard"
title: "Moodboard — KOSMO"
version: "0.1.0"
status: draft
created_at: "2026-09-08T00:00:00Z"
created_by: "opencode"
updated_at: "2026-09-08T00:00:00Z"
evidence_origin: real
sources: ["VDIR-001", "PER-001", "JNY-001"]
related_artifacts: ["VDIR-001", "PER-001", "JNY-001"]
tags: ["moodboard", "KOSMO", "visual-references"]

maturity: exploratory

visual_composition:
  available: false
  status: not_provided

approval:
  required: true
  status: pending
  reviewed_by: null
  reviewed_at: null
  comments: ""
  requested_changes: []

change_history: []
---

# Moodboard — KOSMO

## Metadata

| Campo | Valor |
|-------|-------|
| ID | MOOD-001 |
| Dirección visual | VDIR-001 |
| Persona | PER-001 |
| Journey Map | JNY-001 |
| Madurez | exploratory |

## Concepto visual

**"Claridad técnica accesible"** — Una interfaz que traduce complejidad técnica en pasos simples, con un tono profesional pero cercano.

## Descripción

El moodboard explora referencias visuales que comunican:
1. **Simplicidad** — Interfaz limpia, sin elementos innecesarios
2. **Progreso** — Indicadores visuales de avance
3. **Confianza** — Elementos que transmiten seguridad y profesionalismo
4. **Accesibilidad** — Contraste adecuado, tipografía clara

## Palabras clave

- Limpio
- Profesional
- Accesible
- Progresivo
- Confiable
- Simple
- Moderno

## Personas objetivo

| Persona | Metas de experiencia | Contexto |
|---------|---------------------|----------|
| PER-001 | Convertir una idea en un producto software funcional | Oficina, casa, café |

## Emociones deseadas por fase

| Fase Journey | Emoción | Elemento visual relacionado |
|--------------|---------|---------------------------|
| 1. Idea inicial | Esperanza cautelosa | Formulario simple de entrada |
| 2. Primer contacto | Alivio | Confirmación visual clara |
| 3. Definición de negocio | Seguridad | Resumen visual de negocio |
| 4. Definición de usuario | Comprensión | Requisitos organizados |
| 5. Generación de software | Asombro positivo | Progreso visual de generación |
| 6. Producto final | Satisfacción | Vista previa del producto |

## Referencias visuales

### Referencia 1: Formularios guiados

| Campo | Valor |
|-------|-------|
| reference_id | REF-001 |
| source_type | concept |
| source | Formularios paso a paso estilo Typeform |
| author_or_owner | Typeform |
| license_or_usage_note | Referencia conceptual |
| visual_element | Formularios de un paso a la vez con progreso |
| reason_for_selection | El usuario necesita guía paso a paso sin abrumarse |
| applicable_to | layout, interaccion |
| related_personas | PER-001 |
| related_experience_goals | Claridad, progreso |
| related_journey_phases | 1, 2, 3, 4 |
| status | proposed |

### Referencia 2: Dashboards de progreso

| Campo | Valor |
|-------|-------|
| reference_id | REF-002 |
| source_type | concept |
| source | Dashboards con indicadores de progreso estilo Linear |
| author_or_owner | Linear |
| license_or_usage_note | Referencia conceptual |
| visual_element | Barras de progreso, checklists, estados |
| reason_for_selection | El usuario necesita ver avance tangible en cada paso |
| applicable_to | layout, interaccion |
| related_personas | PER-001 |
| related_experience_goals | Progreso, confianza |
| related_journey_phases | 3, 4, 5 |
| status | proposed |

### Referencia 3: Confirmaciones visuales

| Campo | Valor |
|-------|-------|
| reference_id | REF-003 |
| source_type | concept |
| source | Confirmaciones estilo Notion |
| author_or_owner | Notion |
| license_or_usage_note | Referencia conceptual |
| visual_element | Resúmenes visuales, tarjetas de confirmación |
| reason_for_selection | El usuario necesita ver qué entendió KOSMO para corregir |
| applicable_to | layout, interaccion |
| related_personas | PER-001 |
| related_experience_goals | Confianza, claridad |
| related_journey_phases | 2, 6 |
| status | proposed |

### Referencia 4: Generación de código

| Campo | Valor |
|-------|-------|
| reference_id | REF-004 |
| source_type | concept |
| source | Generadores de código estilo Vercel v0 |
| author_or_owner | Vercel |
| license_or_usage_note | Referencia conceptual |
| visual_element | Vista previa en tiempo real, código generado |
| reason_for_selection | El usuario necesita ver el resultado de su idea |
| applicable_to | layout, interaccion |
| related_personas | PER-001 |
| related_experience_goals | Asombro positivo, satisfacción |
| related_journey_phases | 5, 6 |
| status | proposed |

## Direcciones preliminares

### Dirección cromática

- **Primario:** Azul profesional (confianza, claridad)
- **Secundario:** Verde de éxito (progreso, confirmación)
- **Neutros:** Grises claros y blancos (limpieza, simplicidad)
- **Acento:** Naranja suave (calls to action)

### Dirección tipográfica

- **Sans-serif moderna:** Inter, DM Sans o similar
- **Tamaño base:** 16px
- **Jerarquía clara:** Títulos grandes, cuerpo legible
- **Peso:** Regular (400) para cuerpo, Medium (500) para énfasis

### Tipo de imágenes

- Iconografía lineal simple
- Ilustraciones abstractas geométricas
- Sin fotos de personas (enfocado en el proceso)
- Screenshots del producto generado

### Composición y densidad

- **Densidad baja:** Mucho espacio en blanco
- **Composición centrada:** Formularios centrados
- **Progresión lineal:** Pasos de arriba a abajo o izquierda a derecha

## Elementos a evitar

| Elemento | Razón | Origen |
|----------|-------|--------|
| Colores neón | Pueden ser intimidantes para el usuario no técnico | INS-001 |
| Tipografía decorativa | Dificulta la lectura | PER-001 |
| Iconografía compleja | Confunde al usuario | N-001 |
| Demasiados elementos visuales | Sobrecarga al usuario | JNY-001 |
| Terminología técnica visible | Excluye al ciudadano desarrollador | INS-001 |

## Alternativas descartadas

| Alternativa | Razón de descarte | Referencia |
|-------------|-------------------|------------|
| Interfaz oscura (dark mode) | Puede intimidar al usuario no técnico | PER-001 |
| Colores muy vibrantes | Pueden distraer del contenido | N-001 |
| Tipografía serif | Puede parecer anticuada | VDIR-001 |

## Riesgos de accesibilidad

| Riesgo | Criterio afectado | Mitigación |
|--------|-------------------|------------|
| Contraste insuficiente | WCAG 1.4.3 | Verificar ratio 4.5:1 mínimo |
| Tipografía muy pequeña | WCAG 1.4.4 | Tamaño base 16px mínimo |
| Iconografía sin texto | WCAG 1.1.1 | Incluir labels o tooltips |

## Reglas

1. Cada referencia tiene `reference_id` único
2. Cada referencia tiene justificación vinculada a Persona o Journey
3. No se inventan autores, licencias o URLs
4. Se diferencia inspiración de copia
5. Se documenta qué elemento conceptual se toma
6. Las alternativas descartadas están documentadas
7. Los riesgos de accesibilidad están identificados
8. La aprobación humana está pendiente

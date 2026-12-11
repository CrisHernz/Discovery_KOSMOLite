---
artifact_id: "VDIR-001"
artifact_type: "visual_direction"
title: "Dirección Visual — KOSMO"
version: "0.1.0"
status: draft
created_at: "2026-09-08T00:00:00Z"
created_by: "opencode"
updated_at: "2026-09-08T00:00:00Z"
evidence_origin: real
sources: ["PER-001", "JNY-001", "SM-001", "REL-MVP", "INS-001", "N-001"]
related_artifacts: ["PER-001", "JNY-001", "SM-001", "REL-MVP", "INS-001", "N-001"]
tags: ["visual-direction", "KOSMO", "design"]

approval:
  required: true
  status: pending
  reviewed_by: null
  reviewed_at: null
  comments: ""
  requested_changes: []

change_history: []
---

# Dirección Visual — KOSMO

## Encabezado

- **ID:** VDIR-001
- **Proyecto:** KOSMO
- **Fecha de creación:** 2026-09-08
- **Brief de referencia:** OBJ-001

## Precondiciones

- [x] Persona aprobada: PER-001
- [x] Journey Map aprobado: JNY-001
- [x] Story Map y corte MVP aprobados: SM-001, REL-MVP
- [ ] Oportunidades aprobadas: pendiente
- [x] Brief disponible: OBJ-001
- [x] Restricciones conocidas: ninguna conocida

## Objetivo

Definir qué debe comunicar visual y emocionalmente KOSMO al ciudadano desarrollador: claridad, progreso, confianza y accesibilidad técnica.

## Personas objetivo

| Persona | Tipo | Insight clave | Metas de experiencia |
|---------|------|---------------|---------------------|
| PER-001 | primary | El ciudadano desarrollador necesita traducir ideas vagas a requisitos estructurados | Convertir una idea en un producto software funcional |

## Escenario

Un ciudadano desarrollador quiere crear un producto software (aplicación web, móvil o de escritorio) a partir de una idea en lenguaje natural. No tiene conocimientos técnicos de programación. Necesita que KOSMO lo guíe paso a paso desde la idea hasta el producto funcional.

## Stories del MVP relacionadas

| Story | Actividad | Descripción | Prioridad |
|-------|-----------|-------------|-----------|
| US-001 | Capturar idea | Describir idea en lenguaje natural | Alta |
| US-002 | Capturar idea | Confirmación de idea entendida | Alta |
| US-003 | Capturar idea | Preguntas solo cuando es ambiguo | Alta |
| US-004 | Definir negocio | Definir público objetivo | Alta |
| US-005 | Definir negocio | Definir problema que resuelve | Alta |
| US-006 | Definir negocio | Resumen de lo entendido | Alta |
| US-007 | Definir usuario | Definir qué hará el usuario | Media |
| US-008 | Definir usuario | Visualización de requisitos | Media |
| US-009 | Definir usuario | Corrección de requisitos | Media |
| US-010 | Generar software | Generar especificaciones técnicas | Media |
| US-012 | Generar software | Generar código funcional | Alta |
| US-013 | Obtener producto | Vista previa del producto funcional | Alta |

## Percepciones deseadas

1. **Claridad** — El usuario debe percibir que KOSMO entiende su idea y lo está guiando correctamente. Origen: JNY-001 (fase 1-2, emoción -3 a -1)
2. **Progreso** — El usuario debe ver avance tangible en cada paso. Origen: JNY-001 (fase 3-5, emoción -1 a +2)
3. **Confianza** — El usuario debe sentir que el resultado será útil para su negocio. Origen: JNY-001 (fase 6, emoción +2)
4. **Accesibilidad técnica** — El usuario no debe sentirse abrumado por términos técnicos. Origen: INS-001, N-001

## Emociones deseadas

| Fase Journey | Emoción deseada | Evidencia | Justificación |
|--------------|-----------------|-----------|---------------|
| 1. Idea inicial | Esperanza cautelosa | JNY-001 | El usuario tiene una idea pero no sabe cómo empezar |
| 2. Primer contacto | Alivio | JNY-001 | KOSMO confirma que entendió la idea |
| 3. Definición de negocio | Seguridad | JNY-001 | El usuario ve que su negocio está siendo considerado |
| 4. Definición de usuario | Comprensión | JNY-001 | El usuario ve que KOSMO entiende a su usuario |
| 5. Generación de software | Asombro positivo | JNY-001 | El usuario ve código generado a partir de su idea |
| 6. Producto final | Satisfacción | JNY-001 | El usuario obtiene un producto funcional |

## Percepciones que deben evitarse

1. **Confusión** — El usuario no debe sentir que no entiende qué está pasando. Razón: INS-001, N-001
2. **Frustración** — El usuario no debe sentir que el proceso es demasiado largo o complejo. Razón: JNY-001 (fase 1, emoción -3)
3. **Sobrecarga técnica** — El usuario no debe ver terminología que no entiende. Razón: INS-001
4. **Desconfianza** — El usuario no debe dudar de que el resultado será útil. Razón: JNY-001

## Principios visuales

### Principio 1: Claridad ante complejidad

```yaml
decision_id: DDEC-001
statement: "La interfaz debe ser simple y clara, ocultando la complejidad técnica detrás"
justification: "El ciudadano desarrollador no tiene conocimientos técnicos. La complejidad de generar software debe ser invisible."
derived_from: ["PER-001", "INS-001", "N-001"]
applicable_to: ["moodboard", "paleta", "tipografia", "layout"]
status: proposed
```

### Principio 2: Progreso visible

```yaml
decision_id: DDEC-002
statement: "Cada paso del proceso debe mostrar progreso tangible"
justification: "El usuario necesita ver que está avanzando hacia su objetivo para mantener la motivación."
derived_from: ["JNY-001", "SM-001"]
applicable_to: ["moodboard", "layout", "interaccion"]
status: proposed
```

### Principio 3: Confianza through transparencia

```yaml
decision_id: DDEC-003
statement: "KOSMO debe mostrar qué entendió y permitir correcciones en cada paso"
justification: "El usuario necesita confiar en que su idea está siendo interpretada correctamente."
derived_from: ["JNY-001", "INS-001", "US-002", "US-006"]
applicable_to: ["moodboard", "layout", "interaccion"]
status: proposed
```

### Principio 4: Accesibilidad técnica

```yaml
decision_id: DDEC-004
statement: "Términos técnicos deben ser opcionales o explicados en lenguaje simple"
justification: "El ciudadano desarrollador no conoce terminología técnica. No debe sentirse excluido."
derived_from: ["INS-001", "N-001"]
applicable_to: ["tipografia", "layout", "contenido"]
status: proposed
```

## Principios de interacción relevantes

1. **Wizard de pasos** — Interfaz de progreso paso a paso con indicador visual de avance
2. **Resúmenes visuales** — En cada paso, mostrar un resumen de lo que KOSMO entendió
3. **Corrección fácil** — Permitir editar cualquier paso sin perder el progreso anterior
4. **Modo experto opcional** — Mostrar detalles técnicos solo si el usuario los solicita

## Contexto de uso

- **Plataformas:** Web (principal), móvil (secundaria)
- **Dispositivos:** PC, tablet, smartphone
- **Entorno:** Oficina, casa,咖啡馆
- **Condiciones especiales:** Conexión a internet requerida

## Restricciones de marca existentes

- Ninguna conocida. KOSMO es un producto nuevo.

## Restricciones tecnológicas conocidas

- Generación de código funcional requiere LLM
- Especificaciones técnicas deben ser comprensibles para el usuario
- El producto generado debe ser desplegable

## Condiciones de accesibilidad

| Persona | Condición | Implicación visual |
|---------|-----------|-------------------|
| PER-001 | Sin discapacidades conocidas | Estándar WCAG 2.1 AA |

## Riesgos

| Riesgo | Impacto | Mitigación |
|--------|---------|------------|
| El usuario se confunde con la interfaz | Alto | Wizard claro con progreso visible |
| El producto generado no es útil | Alto | Resúmenes y validación en cada paso |
| La generación de código falla | Alto | Mensajes de error claros y sugerencias |

## Supuestos

1. El ciudadano desarrollador tiene acceso a internet — Verificable: Prueba de concepto
2. El usuario puede describir su idea en texto — Verificable: Entrevista
3. El usuario quiere un producto funcional — Verificable: Entrevista

## Preguntas abiertas

1. ¿Qué tono visual debe tener KOSMO? — Responsable: PO
2. ¿Qué colores identifican a KOSMO? — Responsable: PO
3. ¿Hay restricciones de marca? — Responsable: PO

## Decisiones descartadas

| Decisión | Razón de descarte | Origen |
|----------|-------------------|--------|
| Interfaz completamente técnica | El usuario no es técnico | INS-001 |
| Solo texto sin elementos visuales | El usuario necesita ver progreso | JNY-001 |

## Fuentes

| Fuente | Tipo | Relevancia |
|--------|------|-----------|
| OBJ-001 | Brief | Contexto del proyecto |
| PER-001 | Persona | Metas y contexto |
| JNY-001 | Journey Map | Emociones y pain points |
| INS-001 | Insight | Necesidad de traducción |
| N-001 | Necesidad | Sub-needs del usuario |
| SM-001 | Story Map | Funcionalidades del MVP |

## Reglas

1. Toda decisión visual se relaciona con al menos un artefacto de análisis
2. No se agregan preferencias estéticas no investigadas
3. Las restricciones de marca pertenecen a este artefacto
4. La dirección visual convierte evidencias y restricciones en principios
5. Requiere aprobación de Diseñador/Investigador UX y PO
6. Los valores son `draft` hasta aprobación humana

## Relaciones

- Brief: OBJ-001
- Personas: PER-001
- Journey Maps: JNY-001
- Story Map: SM-001
- Insight: INS-001
- Necesidad: N-001

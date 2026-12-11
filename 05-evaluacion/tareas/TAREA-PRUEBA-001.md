---
artifact_id: "TAREA-PRUEBA-001"
artifact_type: "usability_task"
title: "Tarea — Expresar una idea en lenguaje natural"
version: "1.0.0"
status: draft
related_plan: "PLAN-PRUEBA-001"
source_stories: ["HISTORIA-001"]
source_screens: ["P-02"]
related_journey_phases: ["FASE-JOURNEY-001", "FASE-JOURNEY-002"]
sources: ["STORY-MAP-001", "MVP", "JOURNEY-001"]
related_artifacts: ["PLAN-PRUEBA-001", "TAREA-PRUEBA-002"]
tags: ["evaluacion", "tarea", "usabilidad", "KOSMO", "idea"]

approval:
  required: true
  status: pending
  reviewed_by: null
  reviewed_at: null
  comments: ""
  requested_changes: []

change_history: []
---

# Tarea de usabilidad — Expresar una idea

## 1. Identificación

- **ID:** `TAREA-PRUEBA-001`
- **Plan:** `PLAN-PRUEBA-001`
- **Nombre:** Expresar una idea en lenguaje natural
- **Orden:** 1 dentro del plan

## 2. Objetivo

Evaluar si el participante puede describir una idea de software en lenguaje natural usando la interfaz de KOSMO, sin instrucciones previas y sin asistencia.

## 3. Relación con stories

| Story | Pantalla | Relación |
|-------|------|----------|
| `HISTORIA-001` | `P-02` | Directa |

## 3.1 Verificación estructural

- **Contexto estructural:** `ANALISIS-PROTO-001` (pending)
- **Mapa navegacional:** `MAPA-NAVEGACION-001` (proposed)
- **Ruta cubierta:** pendiente de reconciliación
- **Limitación:** no afirmar que P-01/P-02 existen en el prototipo hasta completar `ANALISIS-PROTO-001` y `MAPA-NAVEGACION-001`.

## 4. Escenario presentado al participante

```
Usted es Andrés, un profesional de negocio que tiene una idea para una aplicación.
Necesita crear una aplicación para gestionar las inscripciones de su negocio.
Los clientes deben poder inscribirse en línea y usted debe poder administrar las inscripciones.

KOSMO es una plataforma que lo guiará para convertir su idea en un producto software funcional.
```

## 5. Instrucción para el participante

```
Describe tu idea en KOSMO como se la explicarías a un amigo.
```

## 6. Estado inicial

- Prototipo en la página principal de proyectos (P-01)
- Sin datos previos en el proyecto
- El participante no ha recibido instrucciones sobre el flujo

## 7. Datos iniciales

| Dato | Valor | Propósito |
|------|-------|-----------|
| Idea de aplicación | "Gestión de inscripciones" | Contexto para que el participante exprese su idea |
| Público objetivo | Clientes del negocio | Información que el participante puede usar |

## 8. Resultado esperado

El participante:
1. Crea un proyecto nuevo desde la página principal (P-01)
2. Escribe una descripción de su idea en el popup de idea dentro del workspace (P-02)
3. Guarda y revisa lo que KOSMO entendió (popup de confirmación)
4. Avanza con "Continuar" cuando la etapa esté completa

## 9. Criterio de éxito

- [ ] El participante encontró y clickeó "Nuevo proyecto"
- [ ] El participante escribió al menos una oración describiendo su idea
- [ ] El participante guardó la idea y revisó la confirmación
- [ ] El participante avanzó con "Continuar"
- [ ] La idea ingresada es comprensible

## 10. Criterio de éxito parcial

- [ ] El participante encontró el campo de texto pero no supo qué escribir
- [ ] El participante escribió algo pero no avanzó al siguiente paso
- [ ] El participante necesitó aclaración sobre qué escribir

## 11. Criterio de fallo

- [ ] El participante no encontró cómo empezar
- [ ] El participante abandonó la tarea sin escribir nada
- [ ] El participante escribió algo que no corresponde a una idea de software

## 12. Condición de abandono

- Tiempo máximo: 3 minutos
- Intentos máximos: 3 (si el participante falla 3 veces, se detiene)
- Otra condición: El participante expresa frustración clara

## 13. Tiempo observado

- **Tiempo máximo:** 3 minutos
- **Justificación del límite:** Es la primera interacción. Si toma más de 3 minutos, hay un problema de comprensión de la interfaz.

## 14. Errores observables

| Error | Descripción | Tipo |
|-------|-------------|------|
| No encuentra "Nuevo proyecto" | El participante no localiza la acción principal | Navegación |
| No sabe qué escribir | El participante duda sobre el contenido del campo | Comprensión |
| Escribe demasiado | El participante pone información irrelevante | Acción |
| No avanza | El participante escribe pero no busca "Continuar" | Navegación |

## 15. Tipos de asistencia

| Nivel | Descripción | Indicador |
|-------|-------------|-----------|
| Ninguna | El participante completa sin ayuda | — |
| Aclaración | El moderador aclara la instrucción | Pregunta de comprensión |
| Pista general | El moderador da una orientación vaga | Sin resultado tras 60s |
| Pista específica | El moderador indica qué buscar | Sin resultado tras 120s |
| Instrucción directa | El moderador dice qué hacer | Sin resultado tras 180s |
| Finalización por moderador | El moderador completa la tarea | Participante no puede continuar |

## 16. Preguntas posteriores

1. ¿Qué esperaba encontrar cuando empezó?
2. ¿Fue fácil saber qué escribir?
3. ¿Algo le pareció confuso?

## 17. Riesgos de sesgo

| Sesgo | Descripción | Mitigación |
|-------|-------------|------------|
| Conocimiento previo | El PO conoce KOSMO y puede navegar por costumbre | Observar si busca o navega intuitivamente |
| Sobreexplicación | El PO puede interpretar la interfaz por experiencia propia | No explicar nada antes de la tarea |

## 18. Elementos que el moderador no debe revelar

- Que "Nuevo proyecto" abre un popup de creación
- Qué tipo de información se espera escribir
- Que hay un wizard de tres etapas
- Que debe avanzar con "Continuar"

## Reglas

1. Redactar en lenguaje natural.
2. No indicar los pasos exactos.
3. No mencionar etiquetas de interfaz si eso revela la solución.
4. No convertir la tarea en una pregunta de opinión.
5. Debe poder observarse inicio y final.
6. Debe relacionarse con al menos una story o propósito transversal justificado.
7. Una tarea puede cubrir varias stories.
8. Una story puede evaluarse mediante varias tareas.
9. No declarar éxito basándose únicamente en satisfacción.

## Relaciones

- Plan: `PLAN-PRUEBA-001`
- Stories: `HISTORIA-001`
- Pantallas: `P-02`
- Journey: `FASE-JOURNEY-001`, `FASE-JOURNEY-002`
- Protocolo: `PROTOCOLO-001`
- Sesiones: `SESION-PRUEBA-001`

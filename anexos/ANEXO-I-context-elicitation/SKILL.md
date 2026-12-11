---
name: context-elicitation
metadata:
  framework_stage: planning
  human_centered_activity: understand_and_specify_context_of_use
description: Guía de preguntas estructuradas para extraer contexto del UX/UI. Organizada en 5 dimensiones. Siempre que el UX/UI no sepa una respuesta, diseña una pregunta para que el UX/UI se la haga al PO.
---

# Context Elicitation

Guía de preguntas estructuradas para extraer contexto del UX/UI. Organizada en 5 dimensiones. Siempre que el UX/UI no sepa una respuesta, diseña una pregunta para que el UX/UI se la haga al PO.

## Objetivo

Obtener contexto completo del proyecto para construir el Brief inicial (`OBJETIVO-NNN`) y el Plan de investigación (`PLAN-INVESTIGACION-NNN`).

## Entradas requeridas

- Acceso al PO o stakeholder clave
- Documentación existente del proyecto (si existe)

## Fuentes permitidas

- Entrevista al PO
- Documentación existente (regulated, documented)
- NO se permiten suposiciones del modelo como fuente primaria

## Restricción de alcance

Esta skill está orientada a obtener información del Product Owner / Cliente:

```text
Context elicitation con PO
≠
Entrevista generativa con usuarios
```

Esta skill cubre:
- Objetivo del producto
- Alcance inicial
- Restricciones
- Contexto organizacional
- Información del PO

La entrevista generativa con usuarios (contexto del usuario, comportamientos, necesidades, motivaciones) es responsabilidad de la skill `discovery-interview`.

## Procedimiento

1. Entrevistar al PO usando las 5 dimensiones
2. Guardar respuestas en `01-planificacion/contexto.md`
3. Generar Brief inicial (`OBJETIVO-NNN`) en `01-planificacion/brief-inicial.md`
4. Generar Plan de investigación (`PLAN-INVESTIGACION-NNN`) en `02-investigacion/plan-investigacion.md`
5. Actualizar `_traceability/vinculos.json`

## Restricción de alcance

Esta skill está orientada a obtener información del Product Owner / Cliente:

```text
Context elicitation con PO
≠
Entrevista generativa con usuarios
```

Esta skill cubre:
- Objetivo del producto
- Alcance inicial
- Restricciones
- Contexto organizacional
- Información del PO

La entrevista generativa con usuarios (contexto del usuario, comportamientos, necesidades, motivaciones) es responsabilidad de la skill `discovery-interview`.

## Resultados esperados

| Artefacto | Ubicación | ID |
|-----------|-----------|-----|
| Contexto | `01-planificacion/contexto.md` | — |
| Brief inicial | `01-planificacion/brief-inicial.md` | `OBJETIVO-NNN` |
| Plan investigación | `02-investigacion/plan-investigacion.md` | `PLAN-INVESTIGACION-NNN` |

## Restricciones de aprobación

- El Brief inicial (`OBJETIVO-001`) requiere aprobación del Investigador y PO.
- El Plan de investigación (`PLAN-INVESTIGACION-001`) requiere aprobación del Investigador.
- Ninguno de los dos queda aprobado sin revisión humana explícita.

## 1. Objetivos del proyecto
- ¿Qué problema de negocio se quiere resolver?
- ¿Por qué se necesita esto ahora?
- ¿Cómo se mide el éxito? (KPIs, métricas)
- ¿Hay algún proyecto similar que se haya intentado antes?
- ¿Qué pasa si no se hace nada?

## 2. Usuarios y stakeholders
- ¿Quiénes usarán directamente el sistema?
- ¿Quiénes se verán afectados aunque no lo usen?
- ¿Quién toma la decisión de compra/adopción?
- ¿Qué sabemos de los usuarios hoy? (datos, estudios previos)
- ¿Hay usuarios primarios y secundarios?

## 3. Tareas y necesidades
- ¿Qué tareas críticas debe soportar el sistema?
- ¿Qué están usando hoy para resolver estas tareas?
- ¿Cuáles son los mayores dolores del proceso actual?
- ¿Hay tareas que deberían ser más rápidas/fáciles?
- ¿Qué flujos son los más frecuentes?

## 4. Entorno y contexto de uso
- ¿Plataforma? (web, móvil, escritorio, kiosko)
- ¿Dispositivos específicos? (tablet, smartphone, PC)
- ¿Dónde se usará? (oficina, campo, casa, vía pública)
- ¿Condiciones especiales? (conexión, ruido, luz, manos ocupadas)
- ¿Hay integración con otros sistemas?

## 5. Restricciones y alcance
- ¿Presupuesto aproximado o rango?
- ¿Timeline? ¿Fecha límite dura?
- ¿Stack tecnológico definido o por definir?
- ¿Regulaciones? (privacidad, accesibilidad, industria)
- ¿Qué queda fuera del alcance? (no-funcionalidades)

## Guía de entrevista para el PO (Product Owner / Cliente)

Preguntas diseñadas para que el UX/UI entreviste al PO cuando el UX/UI no tenga las respuestas:

### Objetivos de negocio
- "¿Cuál es el objetivo principal de este proyecto en términos de negocio?"
- "¿Cómo saber si el proyecto fue exitoso? ¿Qué métricas miraría?"
- "¿Hay presión competitiva? ¿Qué hacen los competidores?"

### Usuarios reales
- "¿Quién exactamente va a usar esto? ¿Podemos hablar con ellos?"
- "¿Hay perfiles distintos de usuarios o todos usan el sistema igual?"
- "¿Quién aprueba y quién paga?"

### Dominio y procesos
- "¿Cómo se hace hoy este proceso? (sin el sistema)"
- "¿Cuáles son los pasos críticos que no pueden fallar?"
- "¿Qué información manejan? ¿De dónde viene?"

### Alcance
- "¿Qué es lo MÍNIMO que debe tener para lanzarse?"
- "¿Qué definitivamente NO debe hacer?"
- "¿Hay fecha de lanzamiento fija o podemos ajustarla?"

### Riesgos
- "¿Cuál es el mayor riesgo del proyecto?"
- "¿Hay algo que ya sabemos que va a ser difícil o complicado?"
- "¿Qué pasaría si no logramos cierta funcionalidad?"

Post-entrevista:
- UX/UI guarda respuestas en `01-planificacion/contexto.md`
- Agente actualiza `_traceability/vinculos.json`

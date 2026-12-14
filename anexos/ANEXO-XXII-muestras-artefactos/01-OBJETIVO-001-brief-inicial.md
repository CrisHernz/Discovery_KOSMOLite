---
artifact_id: "OBJETIVO-001"
artifact_type: "brief"
title: "Brief inicial de Discovery — KOSMO"
version: "0.2.0"
status: draft
created_at: "2026-09-08T00:00:00Z"
created_by: "opencode"
updated_at: "2026-10-28T00:00:00Z"
evidence_origin: mixed
sources: ["FUENTE-001"]
related_artifacts: ["FUENTE-001", "ITERACION-004"]
tags: ["KOSMO", "discovery", "citizen-developer"]

approval:
  required: true
  status: pending
  reviewed_by: null
  reviewed_at: null
  comments: ""
  requested_changes: []

change_history:
  - version: "0.2.0"
    changed_at: "2026-10-28T00:00:00Z"
    changed_by: "opencode"
    change_description: "Se incorpora el feedback de alcance FUENTE-001: KOSMO Lite, tres iteraciones y exclusión de coordinación de horarios/reuniones."
    previous_status: "draft"
---

# Brief inicial de Discovery — KOSMO

## Campos

### Objetivo de Discovery

Comprender el espacio del problema de los citizen developers: quiénes son, qué necesitan, cómo trabajan hoy, qué herramientas utilizan y qué esperan de una plataforma que los guíe para crear soluciones digitales sin programar.

### Situación o problema inicial

Existe una idea para una herramienta llamada KOSMO dirigida a citizen developers. Actualmente no se conoce el perfil real del usuario objetivo, sus problemas específicos, sus restricciones ni sus expectativas. Se requiere investigación exploratoria para fundamentar cualquier decisión de diseño o alcance del producto.

### Contexto conocido

- Nombre del proyecto: KOSMO
- Término clave: "citizen developer"
- Enfoque previsto: herramienta guiada para crear software sin programar
- **KOSMO Lite:** flujo que parte de una idea en lenguaje natural y llega a un producto funcional
- **Iteraciones:** comprensión de la necesidad, requisitos (sin diagramas) y generación/despliegue
- **Fuera de alcance:** coordinación de horarios y reuniones
- La documentación formal sigue siendo limitada; `FUENTE-001` es feedback de alcance, no especificación completa

### Usuarios inicialmente supuestos

> **Nota:** El PO (creador de la idea de KOSMO) es también el usuario objetivo. La entrevista lo explora como citizen developer.

- **PO — Creador de KOSMO:** Persona que concibió la idea de KOSMO, tiene la visión del producto y es también un citizen developer que ha intentado o deseado crear soluciones digitales sin programar
- **Supuesto S1:** El PO ha experimentado personalmente la dificultad de convertir una idea en software sin programar
- **Supuesto S2:** El PO conoce el perfil del citizen developer por experiencia propia
- **Supuesto S3:** El PO ha utilizado o considerado herramientas existentes para crear soluciones digitales

### Hipótesis

- **H1:** Los citizen developers necesitan una herramienta que les guíe paso a paso para convertir ideas en software
- **H2:** El principal obstáculo no es la idea sino la capacidad de formalizarla en requisitos que una herramienta pueda procesar
- **H3:** La confianza en una herramienta de IA depende de poder revisar y corregir lo que la IA interpreta

### Restricciones

- 1 participante: el PO (creador de la idea y usuario objetivo)
- Entrevista de 30-45 minutos
- Presupuesto: no definido
- Cronograma: no definido

### Documentación recibida

- [x] `FUENTE-001` — retroalimentación del profesor sobre alcance e iteraciones
- [ ] Especificación formal completa

### Preguntas abiertas

1. ¿Quiénes son exactamente los citizen developers de KOSMO?
2. ¿Qué tipo de soluciones digitales intentan crear?
3. ¿Qué herramientas usan hoy y por qué no les satisfacen?
4. ¿Qué nivel de conocimiento técnico tienen realmente?
5. ¿Cómo prefieren que una herramienta les guíe?
6. ¿Qué les genera confianza o desconfianza en herramientas de IA?
7. ¿Cómo validan que su idea quedó correctamente representada?

### Fuera de alcance

- Definición de funcionalidades de KOSMO
- Diseño de interfaz o experiencia
- Prototipado o desarrollo
- Definición de modelo de negocio
- Análisis competitivo detallado
- Coordinación de horarios y reuniones (`FUENTE-001`)
- Diagramas en la fase de requisitos (`FUENTE-001`)

### Criterios de finalización

- 1 entrevista de descubrimiento con el PO realizada y transcrita
- Contexto del proyecto documentado con evidencia del PO
- Perfil de citizen developer validado desde la experiencia del PO
- Necesidades principales identificadas y respaldadas
- Vacíos de conocimiento críticos cubiertos

## Metadatos de origen

Este brief se originó desde:
- Idea del proyecto (KOSMO)
- Necesidad de explorar el espacio del problema antes de definir soluciones

## Nota sobre supuestos

Los usuarios, dolores y necesidades no investigados deben etiquetarse como **SUPUESTOS**. No deben presentarse como hechos validados hasta que la investigación los respalde.

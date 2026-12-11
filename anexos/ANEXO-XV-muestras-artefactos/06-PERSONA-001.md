---
artifact_id: "PERSONA-001"
artifact_type: "persona"
title: "Ciudadano desarrollador — Arquetipo preliminar"
version: "0.2.0"
status: draft
created_at: "2026-09-08T00:00:00Z"
created_by: "opencode"
updated_at: "2026-11-11T00:00:00Z"
evidence_origin: mixed
sources: ["INSIGHT-001", "NECESIDAD-001", "HALLAZGO-001", "HALLAZGO-002", "HALLAZGO-003", "HALLAZGO-004", "HALLAZGO-005", "EVIDENCIA-001", "EVIDENCIA-002", "EVIDENCIA-004", "EVIDENCIA-005", "EVIDENCIA-007", "EVIDENCIA-008", "ENTREVISTA-002"]
related_artifacts: ["INSIGHT-001", "NECESIDAD-001", "PARTICIPANTE-001", "ENTREVISTA-001", "ENTREVISTA-002", "JOURNEY-001", "STORY-MAP-001", "MVP", "PANTALLAS-001", "CAMBIO-DISENO-006"]
tags: ["persona", "citizen-developer", "archetype", "preliminary", "dominio-ejemplo", "barberia"]

participantes_representados: ["PARTICIPANTE-001"]

approval:
  required: true
  status: pending
  reviewed_by: null
  reviewed_at: null
  comments: ""
  requested_changes: []

change_history:
  - version: "0.2.0"
    changed_at: "2026-11-11T00:00:00Z"
    changed_by: "opencode"
    change_description: "Se añade el contexto del flujo consolidado P-00–P-06 y un dominio de ejemplo de barbería con Administrador, Barbero y Cliente. Esos perfiles son hipótesis de dominio, no evidencia de usuarios."
    previous_status: "draft"
---

# PERSONA-001 — Ciudadano desarrollador (Arquetipo preliminar)

## Metadata

| Campo | Valor |
|-------|-------|
| ID | PERSONA-001 |
| Tipo | Arquetipo preliminar |
| Fuente | 1 participante (PARTICIPANTE-001 / PO) |
| Validación | Pendiente — requiere entrevistas adicionales |

## Nombre

**"Andrés"** — Nombre ficticio para el arquetipo

## Fotografía

*[Espacio para foto representativa — no es una foto real]*

## Datos demográficos

| Campo | Valor |
|-------|-------|
| Rango de edad | 35-50 años |
| Ocupación | Profesional de negocio / gestor de proyectos |
| Educación | Universitaria (posible posgrado) |
| Experiencia técnica | Baja a media (usa tecnología pero no programa) |
| Contexto laboral | Empresa, emprendimiento o gestión de proyectos |

## Bio

Andrés es un profesional de negocio que tiene ideas para crear soluciones digitales pero no sabe programar. Ha intentado usar herramientas existentes pero las ha encontrado insuficientes o confusas. Necesita una herramienta que lo guíe paso a paso para convertir su idea en un producto que pueda probar en una vista previa; el código y el despliegue quedan para una etapa posterior.

## Objetivos

1. Convertir una idea de negocio en una solución digital funcional
2. Entender qué necesita sin tener que aprender a programar
3. Obtener un resultado tangible y utilizable
4. Mantener el control sobre su idea mientras la herramienta lo guía

## Frustraciones

1. No saber qué información proporcionar para que la herramienta lo entienda
2. Las herramientas existentes requieren conocimiento técnico que no tiene
3. No poder explicar su idea de forma que alguien o algo la entienda
4. Obtener documentación o prototipos que no puede probar
5. No saber si la herramienta entendió correctamente su idea

## Motivaciones

1. Quiere ver su idea convertida en algo que funcione
2. Quiere mantener el control del proceso
3. Quiere confiar en que la herramienta no inventa información
4. Quiere resultados rápidos y tangibles

## Comportamientos

- Tiene una idea vaga y quiere convertirla en algo concreto
- Prefiere que la herramienta le pregunte solo cuando es necesario
- Quiere poder revisar y corregir lo que la herramienta genera
- Espera un producto que pueda probar en una vista previa, no solo documentación
- Busca confianza y transparencia en el proceso

## Necesidades clave (de NECESIDAD-001)

1. **Traducción de ideas vagas a requisitos** — que la herramienta lo guíe en qué información proporcionar
2. **Guía por niveles de abstracción** — negocio → usuario → software
3. **Control de alucinaciones** — que la herramienta no invente información
4. **Resultado validable** — una vista previa interactiva que puede probar; el código y el despliegue quedan para después

## Escenario típico

Andrés tiene una idea para resolver un problema de negocio. No sabe programar pero quiere crear una herramienta digital. Abre KOSMO, describe su idea en una caja de texto y la herramienta prepara un brief inicial. Revisa el brief WYSIWYG, convierte el alcance incluido en un roadmap por capas, especifica cada módulo en un acordeón y llega a una vista previa interactiva. Al final, puede probar el comportamiento del producto; el código y el despliegue quedan para una etapa posterior.

## Cita representativa

> "Lo más difícil es entender las necesidades del cliente. El cliente solo entiende lo que necesita cuando ve el producto funcionando."

## Notas

- **Este es un arquetipo preliminar** basado en un solo participante (el PO)
- El PO tiene nivel técnico alto, lo que puede no ser representativo del citizen developer promedio
- Se recomienda validar con participantes de menor conocimiento técnico
- La persona debe ser revisada cuando haya más evidencia

## Actualización 2026-11-11 — flujo consolidado

Andrés ahora recorre un flujo más concreto:

1. **P-00 Captura de la Idea:** escribe su idea en una caja de texto, sin título ni formulario.
2. **P-02 Brief de Negocio:** revisa un documento WYSIWYG con 6 bloques; confirma o corrige lo que la IA pre-pobló.
3. **P-03 Roadmap:** ve módulos por capas, dependencias y tarjetas bloqueadas.
4. **P-04 Especificación:** expande una tarjeta y trabaja con Job Stories, criterios y EARS plegado.
5. **P-05 Implementación:** observa tareas y progreso sin editarlas.
6. **P-06 Vista previa:** prueba el comportamiento del módulo.

Necesidades adicionales observadas en el diseño, aún no validadas con usuarios:

- escribir en lenguaje natural sin sentir que llena un formulario técnico;
- entender qué se desbloquea y por qué;
- mantener el contexto del roadmap mientras detalla una spec;
- confiar en que la IA propone y no sobrescribe;
- ver comportamiento observable antes de hablar de código o despliegue.

## Dominio de ejemplo: barbería

> **Estado:** hipótesis de dominio. No hay entrevistas con administradores, barberos ni clientes de barbería. Estos perfiles ilustran el producto que Andrés quiere crear; no sustituyen a `PERSONA-001`.

### Perfil de ejemplo — Administrador de barbería

| Campo | Contenido |
|-------|-----------|
| Objetivo | Registrar clientes, agendar citas y generar facturas sin depender de un cuaderno |
| Frustración | Cruces de horarios y datos duplicados |
| Nivel técnico | Bajo; usa herramientas administrativas básicas |
| Necesidad | Ver el estado de las citas y evitar errores de agenda |
| Evidencia | Hipótesis de dominio, no validada |

### Perfil de ejemplo — Barbero

| Campo | Contenido |
|-------|-----------|
| Objetivo | Saber qué clientes atiende y a qué hora |
| Frustración | Cambios de última hora y citas solapadas |
| Nivel técnico | Bajo; usa el móvil como herramienta principal |
| Necesidad | Consultar su agenda del día sin fricción |
| Evidencia | Hipótesis de dominio, no validada |

### Perfil de ejemplo — Cliente

| Campo | Contenido |
|-------|-----------|
| Objetivo | Reservar una cita y saber cuándo le toca |
| Frustración | Llegar y que no haya espacio, o que le cambien la hora |
| Nivel técnico | Variable; espera una experiencia simple |
| Necesidad | Confirmar disponibilidad y recibir una señal clara de su cita |
| Evidencia | Hipótesis de dominio, no validada |

## Límites de la actualización

- La persona principal sigue siendo el ciudadano desarrollador.
- Los perfiles de barbería son arquetipos de ejemplo, no personas validadas.
- No se añaden datos demográficos ni citas de usuarios de barbería porque no existen.
- La actualización no convierte a KOSMO en una app de barbería; la barbería es el dominio de ejemplo del producto que Andrés quiere crear.

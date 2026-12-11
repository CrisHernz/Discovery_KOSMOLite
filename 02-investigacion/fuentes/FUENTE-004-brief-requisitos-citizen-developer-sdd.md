---
artifact_id: "FUENTE-004"
artifact_type: "source"
title: "Investigación documental — contenido del brief de negocio y formatos de requisitos para citizen developers"
version: "0.1.0"
status: "documented"
created_at: "2026-10-30T00:00:00Z"
created_by: "opencode"
updated_at: "2026-10-30T00:00:00Z"
evidence_origin: "inferred"
sources: ["FUENTE-002", "FUENTE-003"]
related_artifacts: ["FUENTE-002", "FUENTE-003", "PLAN-INVESTIGACION-002", "GUIA-ENTREVISTA-002", "INSIGHT-004", "NECESIDAD-004", "OPORTUNIDAD-002", "CAMBIO-DISENO-004", "ITERACION-005", "PANTALLAS-001", "MVP", "STORY-MAP-001"]
tags: ["benchmarking", "brief", "requisitos", "funcionales", "no-funcionales", "citizen-developer", "spec-driven", "KOSMO"]

source_date: "2026-10-30"
source_channel: "investigación documental en línea"
source_type: "desk_research"
evidence_type: "secondary_synthesis"

approval:
  required: false
  status: not_required
  reviewed_by: null
  reviewed_at: null
  comments: "Síntesis documental para fundamentar opciones de brief y formato de requisitos; no es evidencia de usuario ni sustituye la entrevista."
  requested_changes: []

change_history: []
---

# FUENTE-004 — Brief de negocio y requisitos para citizen developers

> **Naturaleza de la fuente:** investigación documental sobre marcos, formatos y prácticas publicadas. No es evidencia de usuario, no prueba que un citizen developer pueda usar KOSMO y no decide por el PO. Las opciones que aquí se presentan deben validarse en `GUIA-ENTREVISTA-002`.

## 1. Preguntas de investigación

1. ¿Qué información aporta más valor a un **brief inicial** para comprender un negocio y cuál es el mínimo suficiente para avanzar?
2. ¿Qué **formato de requisitos** resulta comprensible e intuitivo para un citizen developer, sin perder estructura, verificabilidad ni trazabilidad hacia la construcción de software?
3. ¿Cómo se relacionan los requisitos con **spec-driven development**, con la selección de funcionalidades del MVP y con la generación de software de la iteración 3?

## 2. Método

- Revisión de marcos públicos de visión de producto, análisis de negocio, ingeniería de requisitos, calidad de software y spec-driven development.
- Criterios de selección: fuente pública y verificable; relación directa con brief, requisitos, calidad o generación desde specs; ausencia de datos personales.
- Fecha de consulta: **2026-10-30**.
- Se distingue **patrón documentado** de **inferencia para KOSMO**. Las inferencias se marcan como hipótesis.
- No se realizaron pruebas con usuarios ni auditoría del prototipo.
- Se usa `FUENTE-002` como antecedente interno de patrones de formularios, progreso, estados y accesibilidad.

## 3. Parte A — Qué información aporta valor a un brief de negocio

### 3.1 Marcos revisados

| Marco | Elementos que propone | Aporte para KOSMO | Límite |
|-------|-----------------------|-------------------|--------|
| **Product Vision Board** (Roman Pichler) | Grupo objetivo, necesidades, características clave y metas de negocio | Separa el para quién, el por qué y el qué; obliga a explicitar el valor | Está pensado para visión de producto, no para requisitos detallados |
| **Lean Canvas** (Ash Maurya) | Problema, segmentos, propuesta de valor única, solución, canales, métricas clave, costos e ingresos | Aporta problema, propuesta de valor y métricas; ayuda a distinguir hechos de supuestos | Incluye elementos comerciales que pueden no aplicar a un proyecto interno |
| **Impact Mapping** (Gojko Adzic) | Por qué, quién, cómo y qué | Conecta el objetivo de negocio con actores y comportamientos | No sustituye la definición de requisitos verificables |
| **Project Charter / BABOK** | Objetivo, alcance, interesados, restricciones, supuestos, criterios de éxito | Aporta alcance, restricciones y supuestos; útil para evitar expectativas ocultas | Puede ser demasiado formal para un citizen developer |
| **ISO/IEC/IEEE 29148** | Necesidades de los interesados, contexto del sistema, requisitos y calidad | Refuerza la trazabilidad y la necesidad de requisitos verificables | Su lenguaje es técnico y no está pensado para interfaz de usuario |
| **ISO/IEC 25010** | Calidad del producto: idoneidad funcional, eficiencia de desempeño, compatibilidad, capacidad de interacción, fiabilidad, seguridad de la información, mantenibilidad, flexibilidad y seguridad (safety) | Da un vocabulario para requisitos no funcionales | No indica cómo preguntarlos en lenguaje simple |

### 3.2 Elementos candidatos del brief

| Bloque | Pregunta que responde | Por qué aporta valor | Riesgo si falta |
|--------|-----------------------|---------------------|-----------------|
| **Visión / idea** | ¿Qué quieres crear y para qué? | Da dirección y permite detectar contradicciones | El proyecto se vuelve una lista de funciones sin propósito |
| **Problema / necesidad** | ¿Qué dificultad existe y a quién afecta? | Justifica el producto y orienta prioridades | Se construye una solución sin problema |
| **Público / actores** | ¿Quién usa o participa? | Base para funcionalidades y requisitos | Se omiten usuarios o se mezclan roles |
| **Propuesta de valor** | ¿Qué cambia para el usuario? | Distingue el beneficio de la función | Se confunde “qué hace” con “qué valor entrega” |
| **Metas y señales de éxito** | ¿Cómo sabremos que funcionó? | Permite evaluar el resultado | No hay criterio para decidir si el producto sirve |
| **Reglas de negocio** | ¿Qué condiciones, políticas o excepciones aplican? | Evita comportamientos contradictorios | Los requisitos quedan incompletos o ambiguos |
| **Alcance** | ¿Qué entra y qué no entra? | Controla expectativas y esfuerzo | Crecimiento no controlado del MVP |
| **Restricciones y supuestos** | ¿Qué límites o creencias condicionan el diseño? | Hace explícito lo que no se sabe o no se puede cambiar | Se ocultan dependencias y riesgos |
| **Contexto / glosario** | ¿Qué términos y procesos del negocio deben entenderse igual? | Reduce ambigüedad entre PO, KOSMO y generación | Cada parte interpreta el negocio de forma distinta |

> “Espacio” se interpreta aquí como **contexto del negocio**: el dominio, el proceso actual, los límites y el vocabulario compartido. Si el PO se refería a otra cosa, debe aclararse en la entrevista.

### 3.3 Brief mínimo frente a brief ampliado

La literatura no fija un conjunto universal. Para KOSMO se propone distinguir tres niveles, sujetos a decisión del PO:

| Nivel | Bloques | Uso |
|-------|---------|-----|
| **Mínimo para avanzar** | Visión, problema, público/actores, propuesta de valor, reglas de negocio, alcance | Permite aprobar la Etapa 1 y comenzar la Etapa 2 |
| **Recomendado** | Mínimo + metas/señales de éxito + restricciones/supuestos | Reduce retrabajo y mejora la calidad de los requisitos |
| **Opcional / avanzado** | Glosario, contexto ampliado, competencia, canales, costos | Se revela de forma progresiva cuando aporta valor |

**Inferencia para KOSMO:** el brief no debe ser una lista de campos obligatorios. Debe ser un documento estructurado con un **mínimo suficiente visible**, ejemplos y divulgación progresiva. La señal de completitud debe distinguir “información confirmada” de “supuesto propuesto por KOSMO”.

### 3.4 Lectura del documento actual de P-02

`PANTALLAS-001` ya describe 13 secciones en la Etapa 1: idea inicial, problema principal, cómo funciona hoy, objetivo, actores, necesidades, propuesta de valor, reglas del negocio, restricciones, alcance de la primera versión, fuera de alcance, metas y preguntas abiertas.

La brecha no parece ser la ausencia total de secciones, sino:

1. la relación entre los **tres bloques visibles** y las **13 secciones** del documento;
2. la falta de un **mínimo suficiente** explícito;
3. la mezcla entre hechos confirmados, supuestos y preguntas abiertas;
4. la ausencia de una señal clara de que el brief está listo para pasar a requisitos.

**Hipótesis H-B6:** agrupar las secciones en 7 bloques con un mínimo suficiente y una señal de completitud reduce la sensación de información faltante sin convertir la etapa en un formulario largo.

## 4. Parte B — Formatos de requisitos para citizen developers

### 4.1 Requisitos funcionales y no funcionales

| Tipo | Qué describe | Ejemplo simple | Cómo verificarlo |
|------|--------------|----------------|------------------|
| **Funcional** | Qué debe hacer el sistema para un actor | “El cliente puede reservar un horario disponible” | Resultado observable y criterio de aceptación |
| **No funcional** | Cómo debe comportarse o qué calidad debe tener | “La reserva debe confirmarse en menos de 3 segundos en móvil” | Medición, prueba o revisión explícita |

ISO/IEC 25010 agrupa la calidad del producto en características como idoneidad funcional, eficiencia de desempeño, compatibilidad, capacidad de interacción, fiabilidad, seguridad de la información, mantenibilidad, flexibilidad y seguridad (safety). Para un citizen developer, no hace falta usar esos nombres técnicos; hace falta traducirlos a preguntas simples.

| Característica | Pregunta en lenguaje simple | Ejemplo de requisito no funcional |
|----------------|-----------------------------|-----------------------------------|
| Usabilidad / interacción | ¿Qué tan fácil debe ser completar la tarea? | “El usuario debe poder reservar sin ayuda en menos de 3 minutos” |
| Accesibilidad | ¿Puede usarlo alguien con teclado, lector de pantalla o baja visión? | “Todos los controles deben ser accesibles por teclado y tener texto alternativo” |
| Rendimiento | ¿Cuánto puede tardar? | “La búsqueda de horarios debe responder en menos de 2 segundos” |
| Seguridad | ¿Quién puede ver o cambiar qué? | “Solo el administrador puede cancelar una cita ajena” |
| Privacidad | ¿Qué datos se recogen y para qué? | “No se solicitan datos que no sean necesarios para la reserva” |
| Fiabilidad | ¿Qué pasa si algo falla? | “Si se cae la conexión, la reserva no se guarda a medias” |
| Compatibilidad | ¿En qué dispositivos o navegadores debe funcionar? | “Debe funcionar en móvil y escritorio con los navegadores acordados” |
| Mantenibilidad | ¿Qué tan fácil será cambiarlo después? | “Las reglas de negocio deben estar separadas de la interfaz” |

> Los ejemplos son ilustrativos. No son requisitos de KOSMO ni datos validados del negocio.

### 4.2 Formatos comparados

| Formato | Estructura | Facilidad para citizen developer | Verificabilidad | Riesgo |
|---------|------------|--------------------------------|-----------------|--------|
| **Historia de usuario + criterios de aceptación** | “Como [actor], quiero [acción] para [beneficio]” + Dado/Cuando/Entonces | Alta: lenguaje natural y foco en valor | Alta si los criterios son observables | Puede quedarse en el “qué” y omitir reglas o calidad |
| **Caso de uso** | Actor, precondición, flujo principal, alternativos, postcondición | Media: más completo, pero más formal | Alta | Puede ser demasiado extenso para un citizen developer |
| **EARS** | “Mientras/ Cuando/ Si…, el sistema debe…” | Media: patrón claro, pero requiere entrenamiento | Muy alta | La sintaxis puede sentirse técnica |
| **Ficha estructurada** | ID, actor, funcionalidad, condición, comportamiento, resultado, criterio | Alta si los campos están en lenguaje simple | Alta | Si hay demasiados campos, se percibe como formulario |
| **Tabla de reglas / decisiones** | Condiciones y resultados en tabla | Media: excelente para reglas complejas | Muy alta | No cubre bien funcionalidades narrativas |
| **Job story** | “Cuando [situación], quiero [motivación] para [resultado]” | Alta: centrada en contexto | Media | Puede omitir criterios de aceptación |
| **Checklist de “listo para construir”** | Lista de campos y calidad | Alta como control, no como formato único | Alta | No reemplaza la redacción del requisito |

### 4.3 Ficha REQ-KOSMO propuesta (base, no decisión)

Una ficha que combine lo mejor de la historia y la estructura, con campos en lenguaje simple:

| Campo | Pregunta que ayuda a completar | Obligatorio |
|-------|-------------------------------|-------------|
| **ID** | ¿Cómo lo identificamos? | Sí |
| **Tipo** | ¿Es funcional o no funcional? | Sí |
| **Actor** | ¿Quién lo necesita? | Sí |
| **Funcionalidad** | ¿A qué funcionalidad pertenece? | Sí |
| **Necesidad** | ¿Qué quiere conseguir? | Sí |
| **Condición / disparador** | ¿Cuándo aplica? | Sí |
| **Comportamiento esperado** | ¿Qué debe permitir o impedir el sistema? | Sí |
| **Resultado observable** | ¿Qué verá o recibirá el usuario? | Sí |
| **Criterio de aceptación** | ¿Cómo comprobamos que funciona? | Sí |
| **Prioridad** | ¿Es imprescindible para el MVP? | Sí |
| **Estado** | ¿Borrador, en revisión o aprobado? | Sí |
| **Supuestos / pendientes** | ¿Qué falta confirmar? | No, pero visible |

Para un requisito **no funcional**, los campos “condición” y “resultado observable” se sustituyen por:

- **Característica de calidad** (usabilidad, accesibilidad, rendimiento, seguridad, etc.).
- **Contexto de medición** (dispositivo, carga, usuario, escenario).
- **Criterio verificable** (umbral, prueba o revisión).

### 4.4 Ejemplo ilustrativo

**Funcional**

```text
REQ-F-03 · Evitar reservas cruzadas
Tipo: Funcional
Actor: Cliente
Funcionalidad: Reservar una cita
Necesidad: Elegir un horario disponible sin crear un conflicto.
Condición: El cliente seleccionó barbero, fecha y hora.
Comportamiento esperado: Antes de guardar, el sistema verifica que el horario siga disponible.
Resultado observable: Si está disponible, la cita se registra. Si no, no se guarda y se explica el conflicto.
Criterio de aceptación: Dado que otro cliente ocupó el horario, cuando se confirma la reserva, entonces el sistema impide guardarla y pide elegir otro horario.
Prioridad: MVP
Estado: Borrador
```

**No funcional**

```text
REQ-NF-01 · Confirmación rápida en móvil
Tipo: No funcional — Rendimiento
Actor: Cliente
Funcionalidad: Reservar una cita
Necesidad: Confirmar sin esperas que parezcan un fallo.
Contexto: Conexión móvil habitual, hasta 100 reservas simultáneas.
Criterio verificable: La confirmación se muestra en menos de 3 segundos en el percentil 95.
Prioridad: MVP
Estado: Borrador
```

> Los umbrales son ilustrativos. KOSMO no debe inventar métricas; debe pedirlas o marcarlas como supuesto.

### 4.5 Reglas de redacción y “listo para construir”

Un requisito debe:

1. describir un solo comportamiento principal;
2. tener un actor y una funcionalidad de origen;
3. poder comprobarse con un resultado observable o un criterio verificable;
4. usar términos del negocio;
5. separar hechos confirmados de supuestos;
6. marcar la información pendiente;
7. evitar adjetivos ambiguos sin criterio (“rápido”, “fácil”, “intuitivo”);
8. no mezclar requisitos funcionales y no funcionales sin distinguirlos;
9. no inventar políticas, tiempos, precios o métricas;
10. no describir componentes técnicos que el usuario no solicitó.

**Definición de “listo para construir”:** un requisito está listo cuando tiene ID, tipo, actor, funcionalidad, necesidad, condición, comportamiento, resultado, criterio de aceptación, prioridad y estado, y no tiene pendientes críticos sin marcar.

### 4.6 Opciones de formato para KOSMO

| Opción | Cómo funciona | Ventaja | Riesgo | Qué validar |
|--------|---------------|---------|--------|-------------|
| **A. Ficha estructurada** | Formulario breve por requisito con los campos de la ficha REQ-KOSMO | Claridad, trazabilidad y verificabilidad | Puede sentirse como formulario técnico | Si el citizen developer completa los campos sin ayuda |
| **B. Historia + criterios** | El usuario escribe “Como… quiero… para…” y luego Dado/Cuando/Entonces | Lenguaje natural y foco en valor | Puede omitir reglas y calidad | Si los criterios le resultan suficientes |
| **C. Lenguaje natural guiado + extracción** | El usuario describe el requisito; KOSMO propone la ficha y el usuario corrige | Bajo esfuerzo inicial | Depende de la confianza en la extracción | Si el usuario entiende y corrige la propuesta |

**Inferencia para KOSMO:** la opción C puede reducir la carga, pero necesita una revisión explícita y una forma de ver la ficha resultante. La opción A puede ser más confiable para la generación, pero debe evitar la sensación de formulario. Una **ficha con campos plegables y ejemplos** puede combinar ambas.

## 5. Parte C — Spec-driven development aplicado a KOSMO

### 5.1 Qué significa spec-driven development

Birgitta Böckeler describe la SDD como la práctica de escribir una “spec” antes del código, donde la spec se convierte en la fuente de verdad para la persona y la IA. Distingue tres niveles:

| Nivel | Qué implica | Implicación para KOSMO |
|-------|-------------|------------------------|
| **Spec-first** | Se escribe una spec antes de generar; después puede descartarse | Sirve para generar una funcionalidad, pero no conserva la spec como fuente |
| **Spec-anchored** | La spec se conserva y se usa para evolucionar y mantener | Permite trazabilidad y cambios posteriores |
| **Spec-as-source** | La spec es el artefacto principal; la persona no edita el código | Es el nivel más ambicioso y el más riesgoso para un citizen developer |

La misma autora advierte que la SDD no está definida de forma única y que las herramientas crean muchos artefactos que pueden provocar sobrecarga de revisión, falsa sensación de control y dificultad para separar lo funcional de lo técnico.

### 5.2 Patrones observados en herramientas

| Herramienta | Flujo | Estructura de la spec | Lectura para KOSMO |
|-------------|-------|------------------------|--------------------|
| **Kiro** | Requisitos → Diseño → Tareas | Historias de usuario con criterios de aceptación en formato Dado/Cuando/Entonces; diseño técnico; tareas trazables | Confirmar que una spec por funcionalidad con criterios de aceptación es un patrón viable |
| **GitHub Spec Kit** | Constitución → Especificar → Planificar → Tareas → Implementar | Spec, plan, tareas, checklists y revisión por pasos | Aporta la idea de “constitución” (principios estables) y de checklists de calidad |
| **Tessl** | Spec como fuente; código generado | Spec estructurada y sincronizada con el código | Muestra el nivel spec-as-source, aún en beta y con riesgos de no determinismo |

### 5.3 Implicaciones para KOSMO

**Inferencia:** KOSMO no necesita adoptar una herramienta de SDD. Necesita adoptar el principio de que **una spec verificable por funcionalidad** es la unidad que conecta negocio, requisitos, MVP y generación.

Pipeline propuesto, sujeto a decisión del PO:

```text
Brief del negocio aprobado
  → Actor
    → Funcionalidad
      → Spec de funcionalidad
        ├── Requisitos funcionales
        ├── Requisitos no funcionales
        └── Criterios de aceptación
          → Inclusión en el MVP (sí/no)
            → Generación de software (iteración 3)
              → Verificación contra criterios
                → Vista previa / despliegue (decisión posterior)
```

Reglas que se derivan del patrón:

1. La spec se escribe por funcionalidad, no por pantalla ni por base de datos.
2. Cada requisito tiene un criterio de aceptación que puede convertirse en prueba.
3. Solo se genera lo que está aprobado y marcado para el MVP.
4. La persona revisa y aprueba; KOSMO propone y estructura.
5. La spec conserva su origen (actor, funcionalidad, necesidad) para poder rastrear cambios.
6. La spec debe ser pequeña y revisable; no conviene generar documentos enormes antes de validar.
7. La separación entre requisito funcional y detalle técnico debe ser explícita.
8. El estado de la spec (borrador, en revisión, aprobada) debe ser visible.

### 5.4 Riesgos y mitigaciones

| Riesgo | Señal | Mitigación |
|--------|-------|------------|
| **Sobrecarga de revisión** | Muchos documentos y campos repetidos | Spec corta por funcionalidad, campos plegables y resumen |
| **Falsa sensación de control** | La IA ignora instrucciones o genera de más | Revisión humana, criterios verificables y pruebas |
| **No determinismo** | La misma spec genera resultados distintos | Versionar la spec, comparar resultados y aceptar que la generación no es reproducible al 100% |
| **Mezcla de funcional y técnico** | El requisito incluye tablas o frameworks | Separar “qué necesita el usuario” de “cómo se implementa” |
| **Citizen developer convertido en analista técnico** | Se le pide lenguaje de ingeniería | Preguntas simples, ejemplos y plantillas |
| **Requisitos no verificables** | “Debe ser rápido” sin criterio | Exigir condición, resultado y criterio de aceptación |
| **Crecimiento del MVP** | Todo se marca como incluido | Toggle explícito y revisión de alcance |

## 6. Lo que esta investigación no permite afirmar

- Que el PO prefiera una opción de brief o de requisitos.
- Que los ítems propuestos sean todos necesarios para KOSMO.
- Que el formato REQ-KOSMO sea usable sin prueba con usuarios.
- Que la generación desde specs produzca software de calidad en KOSMO.
- Que el despliegue entre en el alcance de la iteración 3.
- Que la investigación documental cierre la iteración 2; solo informa las opciones que se validarán.

## 7. Fuentes consultadas

| ID | Fuente | Uso en este documento | URL |
|----|--------|----------------------|-----|
| S16 | Roman Pichler — *The Product Vision Board* | Visión, grupo objetivo, necesidades, metas | https://www.romanpichler.com/tools/product-vision-board/ |
| S17 | Ash Maurya / Lean Stack — *Lean Canvas* | Problema, propuesta de valor, métricas | https://leanstack.com/lean-canvas |
| S18 | Gojko Adzic — *Impact Mapping* | Por qué, quién, cómo, qué | https://www.impactmapping.org/ |
| S19 | IIBA — *BABOK Guide* | Análisis de negocio, stakeholders, requisitos | https://www.iiba.org/career-resources/a-business-analysis-professionals-foundation-for-success/babok/ |
| S20 | ISO/IEC/IEEE 29148 — *Requirements engineering* | Requisitos verificables y trazabilidad | https://standards.ieee.org/ieee/29148/6937/ |
| S21 | ISO/IEC 25010 — *Product quality model* | Características de calidad y requisitos no funcionales | https://iso25000.com/index.php/en/iso-25000-standards/iso-25010 |
| S22 | Alistair Mavin — *EARS: Easy Approach to Requirements Syntax* | Patrón estructurado de requisitos | https://alistairmavin.com/ears/ |
| S23 | Agile Alliance — *Given-When-Then* | Criterios de aceptación | https://www.agilealliance.org/glossary/given-when-then/ |
| S24 | Mountain Goat Software — *User Stories* | Historia de usuario y valor | https://www.mountaingoatsoftware.com/agile/user-stories |
| S25 | Birgitta Böckeler / Martin Fowler — *Understanding Spec-Driven Development* (2025) | Niveles de SDD y riesgos | https://martinfowler.com/articles/exploring-gen-ai/sdd-3-tools.html |
| S26 | GitHub — *Spec Kit* | Flujo spec → plan → tareas → implementación | https://github.com/github/spec-kit |
| S27 | Kiro — *Specs* | Requisitos, diseño y tareas; criterios de aceptación | https://kiro.dev/docs/specs/ |
| S28 | W3C — *WCAG 2.2* | Accesibilidad como requisito no funcional | https://www.w3.org/TR/WCAG22/ |

## 8. Relaciones

- Observación del PO: `FUENTE-003`
- Antecedente interno: `FUENTE-002`
- Informa el plan: `PLAN-INVESTIGACION-002`
- Informa la guía: `GUIA-ENTREVISTA-002`
- Fundamenta el insight: `INSIGHT-004`
- Fundamenta la necesidad: `NECESIDAD-004`
- Fundamenta las opciones: `OPORTUNIDAD-002`
- Informa el cambio: `CAMBIO-DISENO-004`
- Se usa en la iteración: `ITERACION-005`
- No sustituye la entrevista ni la evidencia de usuario.

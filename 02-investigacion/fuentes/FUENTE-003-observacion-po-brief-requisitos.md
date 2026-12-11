---
artifact_id: "FUENTE-003"
artifact_type: "source"
title: "Observación del PO — brief de negocio ampliado y formato de requisitos para citizen developers"
version: "0.1.0"
status: "documented"
created_at: "2026-10-30T00:00:00Z"
created_by: "opencode"
updated_at: "2026-10-30T00:00:00Z"
evidence_origin: "real"
sources: ["ITERACION-005", "PANTALLAS-001", "MVP", "STORY-MAP-001"]
related_artifacts: ["ITERACION-005", "PLAN-INVESTIGACION-002", "GUIA-ENTREVISTA-002", "FUENTE-004", "INSIGHT-003", "INSIGHT-004", "NECESIDAD-004", "OPORTUNIDAD-002", "CAMBIO-DISENO-004", "PANTALLAS-001", "MVP", "STORY-MAP-001"]
tags: ["po", "observacion", "brief", "requisitos", "citizen-developer", "spec-driven", "KOSMO"]

source_date: "2026-10-30"
source_channel: "mensaje directo del PO durante la iteración 2 (Requisitos)"
source_type: "po_observation"
evidence_type: "primary_observation"

approval:
  required: false
  status: not_required
  reviewed_by: null
  reviewed_at: null
  comments: "Observación directa del PO. No es evidencia de usabilidad ni un requisito aprobado; alimenta la investigación de la iteración 2."
  requested_changes: []

change_history: []
---

# FUENTE-003 — Observación del PO sobre el brief y los requisitos

> **Naturaleza de la fuente:** observación directa del PO durante la iteración 2. Describe su expectativa sobre el contenido del brief de negocio y el formato de requisitos. No es una prueba de usabilidad, no valida el prototipo y no convierte la propuesta en un requisito aprobado.

## 1. Contexto

La observación se produce después de la recomendación de separar en la Etapa 1 los tres bloques visibles (público, problema y reglas). El PO considera que esa separación es correcta, pero que **falta información** para que la etapa cumpla su función de contextualización inicial. También precisa cómo debería abordarse la Etapa 2 y qué investigación hace falta antes de proponer un cambio de diseño.

## 2. Registro literal

> Quiero que realizces lo siguiente
> Aquí la parte de la, en este caso, de la observación que había presentado el usuario en cuanto a la recomendación de separar, en este caso, en la etapa uno los tres bloques visibles, sin embargo, dijo que faltaba información. En este caso, lo que podría plantearse es tener la opción de implementar nuevos ítems, como por ejemplo, la parte de visión, espacio, actores, propuesta, metas, reglas de negocio, alcance, donde se definiría de forma inicial la contextualización o un brief del proyecto, que a partir de ello pues pueda trabajar después. En la etapa dos, como se está haciendo, a través de funcionalidades divididas por cada uno de los actores y requisitos dentro de cada funcionalidad, lo cual ya vendría, en este caso, pues abordando la etapa, bueno, la iteración dos. Lo fundamental aquí es investigar, y esta es la parte de investigación, qué información es pues la que más le aporta valor, en este caso, a un brief inicial de la comprensión del negocio, ya que esa es la primera etapa. Después, en la segunda, realmente para el perfil que se está abordando, que es un citizen developer, qué formato de requisitos o, en este caso, cómo se aborda esta parte de definir requisitos y que tengan el valor de que al usuario le sea fácil e intuitivo, pero a su vez que sea pues bien estructurado y tenga los fundamentos para construir un software de calidad. Esa es la investigación que se debe hacer. Y por otro lado, pues la división creo que está bien en cuanto a cómo está subdividido cada información, en este caso, en actores se pasaría a funcionalidades y dentro de funcionalidades a los requisitos que están ligados a cada uno de estos. Ahora, para una comprensión de este perfil y cómo sería este formato de de los requisitos o cómo se abordaría esa parte. Todo esto se debe aclarar con la entrevista y a su vez también con investigación donde se proponga formatos o, en este caso, maneras de que el usuario pueda definir sus requisitos, pero ya más ligados a requisitos funcionales y no funcionales en la construcción del software, ligados a cada actor obviamente y funcionalidades. Esto basándose en la idea de que spec driven development itera o, en este caso, va Vaya implementando software a través de cada una de las specs que va generando. Entonces, esto se lo relacionaría a funcionalidades y dentro de cada funcionalidad, requisitos. A partir de todo esto se podría construir un MVP en el cual pues tenga las funcionalidades que el usuario quiera implementar. Como se puede observar en el prototipo, se tienen opciones de que vaya incluido en el MVP y de esta forma se podría construir una, en este caso construir y generar la primera, pues ya sea iteración tres donde tenemos ya un producto generado para pasar después a un despliegue, pero de momento es la generación de software a partir de ya los requisitos que el usuario en este caso esté definiendo.

> **Nota:** el texto conserva giros y repeticiones propias de un mensaje dictado. No se corrige la redacción para no alterar el sentido.

## 3. Interpretación normalizada

### 3.1 Etapa 1 — Comprender el negocio

El PO no propone eliminar los tres bloques visibles. Propone **ampliar el brief** para que la etapa 1 no se limite a público, problema y reglas. Los elementos mencionados son:

- visión;
- contexto o espacio del negocio;
- actores;
- propuesta de valor;
- metas;
- reglas de negocio;
- alcance.

La intención es que la Etapa 1 produzca una **contextualización inicial o brief del proyecto** que sirva de base para las etapas siguientes. La pregunta de investigación asociada es:

> ¿Qué información aporta más valor a un brief inicial para comprender el negocio, y cuál es el mínimo suficiente para que el usuario pueda avanzar?

### 3.2 Etapa 2 — Lo que hará la aplicación

El PO valida la estructura actual:

```text
Actor → Funcionalidad → Requisitos
```

No pide cambiar esa jerarquía. Pide investigar **cómo se define un requisito** para que un citizen developer pueda escribirlo y revisarlo con facilidad, sin perder estructura ni verificabilidad. Los requisitos deben:

- estar ligados a un actor y a una funcionalidad;
- distinguir entre **funcionales** y **no funcionales**;
- ser comprensibles e intuitivos para el perfil;
- tener fundamento suficiente para construir software de calidad.

### 3.3 Enfoque spec-driven

El PO relaciona la definición de requisitos con **spec-driven development**: el software se implementa iterando a partir de las specs que se generan. La spec se asocia a una funcionalidad y contiene sus requisitos. El MVP se construye con las funcionalidades que el usuario decida incluir, usando el control de inclusión que ya aparece en el prototipo. La iteración 3 genera software a partir de los requisitos definidos; el despliegue queda para después.

### 3.4 Método solicitado

El PO pide combinar:

1. **investigación documental** que proponga formatos y maneras de definir requisitos;
2. **entrevista** para aclarar el perfil, el formato y las decisiones.

## 4. Qué afirma y qué no afirma esta fuente

| Afirma | No afirma |
|--------|-----------|
| El PO percibe que la Etapa 1 necesita más información que los tres bloques actuales | Que los ítems mencionados deban implementarse todos ni en ese orden |
| El PO considera adecuada la jerarquía actor → funcionalidad → requisitos | Que el formato actual de requisitos sea inadecuado para todos los usuarios |
| El PO quiere requisitos funcionales y no funcionales comprensibles y verificables | Que exista un formato único o ya validado |
| El PO vincula los requisitos con la generación de software basada en specs | Que la iteración 3 ya esté diseñada o aprobada |
| El PO pide investigación y entrevista antes de cambiar el prototipo | Que esta observación cierre la investigación o apruebe un cambio |

## 5. Implicaciones para la investigación

- Agregar preguntas sobre el contenido y el mínimo suficiente del brief.
- Agregar preguntas sobre el formato de requisitos y la distinción funcional/no funcional.
- Preguntar cómo se relacionan la spec, la funcionalidad, el MVP y la generación.
- Mantener la jerarquía actor → funcionalidad → requisitos como base, sujeta a confirmación.
- No implementar los ítems del brief ni el formato de requisitos sin decisión del PO.
- Contrastar la propuesta con `FUENTE-004` y registrar qué se confirma, se ajusta o se descarta.

## 6. Limitaciones

- Es la opinión de una sola persona, con rol dual PO/usuario proxy.
- No es evidencia de usabilidad ni de comprensión por parte de un citizen developer real.
- El mensaje es una descripción de intención, no una especificación cerrada.
- Los términos “espacio”, “propuesta” y “metas” requieren definición operativa.
- La relación con spec-driven development es una hipótesis de producto, no una decisión validada.

## 7. Relaciones

- Iteración: `ITERACION-005`
- Plan: `PLAN-INVESTIGACION-002`
- Guía: `GUIA-ENTREVISTA-002`
- Investigación documental: `FUENTE-004`
- Insight: `INSIGHT-004`
- Necesidad: `NECESIDAD-004`
- Oportunidad: `OPORTUNIDAD-002`
- Cambio de diseño: `CAMBIO-DISENO-004`
- Pantallas: `PANTALLAS-001`
- Alcance: `MVP`, `STORY-MAP-001`

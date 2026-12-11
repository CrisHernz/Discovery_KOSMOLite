# KOSMO: flujo y estructura de las etapas 1 y 2

## 1. Propósito del documento

Este documento resume cómo funciona actualmente el flujo de KOSMO hasta la Etapa 2 y define qué información debe capturarse para ayudar a **citizen developers** —personas que conocen su negocio, pero no necesariamente saben programar o redactar requisitos técnicos— a convertir una idea en una especificación clara, revisable y trazable.

El objetivo no es enseñar ingeniería de software. KOSMO debe traducir el conocimiento del usuario a una estructura que pueda revisarse y, posteriormente, prepararse para implementación.

---

## 2. Usuario y contexto de uso

### Usuario principal

El usuario es un profesional de negocio, emprendedor o gestor de proyectos que:

- Conoce el problema y el funcionamiento de su negocio.
- Puede explicar una idea con sus propias palabras.
- No sabe necesariamente qué información necesita una especificación.
- No desea aprender terminología técnica para avanzar.
- Necesita comprobar que KOSMO entendió correctamente.
- Quiere corregir información sin perder el trabajo realizado.
- Desconfía de información inventada o aplicada automáticamente por una IA.

### Necesidades durante el flujo

El usuario debe poder:

1. Expresar su idea sin completar un cuestionario técnico.
2. Leer lo que KOSMO entendió en un documento coherente.
3. Editar directamente el contenido.
4. Distinguir entre información en revisión y aprobada.
5. Comprender qué falta y por qué afecta el progreso.
6. Conservar la relación entre negocio, actores, funcionalidades y requisitos.
7. Pedir ayuda a KOSMO sin que se apliquen cambios sin autorización.
8. Consultar el historial de cambios por etapa y artefacto.

### Principio central

> KOSMO propone y estructura; el usuario revisa, corrige y aprueba.

---

## 3. Flujo general

```text
Proyectos
   ↓
Crear proyecto y describir la idea
   ↓
KOSMO solicita aclaraciones solo si existe ambigüedad
   ↓
Confirmación inicial de lo comprendido
   ↓
Etapa 1: Comprender el negocio
   ↓
Documento del negocio aprobado
   ↓
Etapa 2: Lo que hará la aplicación
   ↓
Actores → funcionalidades → documentos de requisitos
   ↓
Revisión del alcance del MVP
   ↓
Preparación para validar el comportamiento
```

El wizard superior comunica la posición dentro del proceso, pero no funciona como navegación directa. El avance y retroceso se realizan mediante los controles persistentes de navegación de etapa.

---

## 4. Etapa 1: Comprender el negocio

### Objetivo

Transformar la idea inicial en una descripción compartida y aprobada del negocio antes de definir la aplicación.

La pregunta que debe responder esta etapa es:

> ¿KOSMO y el usuario entienden de la misma manera el problema, las personas involucradas y el resultado esperado?

### Artefacto principal

La etapa contiene un único **Documento del negocio** en Markdown. No se aprueba cada apartado por separado; se revisa el documento completo.

### Estructura del documento

#### 1. La idea

Debe explicar:

- Qué quiere crear el usuario.
- Para qué negocio o actividad.
- Qué proceso quiere mejorar.
- Qué resultado general espera.

#### 2. Público y problema

Debe identificar:

- Quién experimenta el problema.
- Quién participa actualmente en el proceso.
- Qué dificultad existe.
- Qué consecuencias genera esa dificultad.
- Qué información todavía no está confirmada.

#### 3. Cómo funcionará

Debe describir:

- Qué podrá hacer cada tipo de persona en términos generales.
- Cómo cambiará el proceso actual.
- Qué partes requieren aclaración.
- Qué supuestos propone KOSMO.

No debe definir todavía interfaces, tecnologías o implementación.

#### 4. Meta del proyecto

Debe indicar:

- Qué resultado de negocio se espera.
- Qué mejora debería percibir el usuario.
- Qué señal permitiría saber que la solución es útil.

No deben inventarse métricas, porcentajes, precios o plazos que el usuario no haya proporcionado.

### Estados del documento

El documento puede estar en:

- **En revisión:** se está editando o todavía no ha sido aprobado.
- **Aprobado:** el usuario considera que representa correctamente el negocio.

Cuando el documento vuelve a editarse, cambia automáticamente a **En revisión**.

El usuario solo puede avanzar a la Etapa 2 cuando el documento está **Aprobado**.

### Edición y guardado

- El documento se presenta inicialmente como Markdown renderizado.
- El usuario puede hacer clic sobre él para editarlo.
- El editor permite títulos, listas, negrilla, cursiva, subrayado y pantalla completa.
- Los cambios se guardan automáticamente.
- Mientras se guarda, se muestra un indicador temporal.
- La acción **Guardar cambios** cierra el editor y vuelve a la vista renderizada.
- Guardar no equivale a aprobar.

### Resultado de la Etapa 1

Un documento de negocio aprobado que funciona como fuente para:

- Descubrir actores.
- Proponer funcionalidades.
- Validar si un actor pertenece al contexto.
- Explicar el origen de los requisitos.
- Detectar contradicciones futuras.

---

## 5. Etapa 2: Lo que hará la aplicación

### Objetivo

Convertir el documento del negocio en una definición estructurada de:

```text
Actor
  └── Necesidad
       └── Funcionalidad
            └── Documento de requisitos
```

La pregunta que debe responder esta etapa es:

> ¿Está claro quién utilizará la aplicación, qué podrá hacer y cómo comprobaremos que cada funcionalidad se comporta correctamente?

---

## 6. Actores

### Definición

Un actor representa una persona o tipo de usuario que interactúa directamente con la aplicación para conseguir un resultado.

Ejemplos del proyecto de barbería:

- Cliente.
- Administrador.
- Barbero.
- Recepcionista.

Un actor no debe representar:

- Una pantalla.
- Una base de datos.
- Una herramienta externa.
- Un proceso automático sin interacción humana.
- Una persona que no utilizará realmente la aplicación.

### Información de un actor

Cada actor debe contener:

1. **Nombre comprensible:** cómo se conoce a esa persona en el negocio.
2. **Necesidad principal:** qué necesita conseguir mediante la aplicación.
3. **Funcionalidades relacionadas:** qué podrá hacer.
4. **Requisitos asociados:** cómo se verificará cada funcionalidad.

### Creación asistida

KOSMO puede proponer actores utilizando el Documento del negocio.

Si el usuario introduce un actor que parece ajeno al contexto:

- KOSMO muestra una advertencia clara.
- Explica por qué podría no corresponder al proyecto.
- No bloquea la creación.
- Conserva la decisión final del usuario.

### Presentación

Los actores se muestran como elementos plegables para evitar documentos excesivamente largos.

Al estar comprimido, cada actor muestra:

- Nombre.
- Necesidad.
- Número de funcionalidades.
- Número de requisitos.

Al desplegarlo, se muestran sus funcionalidades y documentos de requisitos.

Los actores no tienen estados individuales. El avance se comunica mediante su contenido y el progreso global de la etapa.

---

## 7. Funcionalidades

### Definición

Una funcionalidad describe una capacidad que la aplicación ofrece a un actor.

Debe redactarse desde el valor para el usuario, no desde la solución técnica.

#### Correcto

> Reservar una cita en un horario disponible.

#### Evitar

> Crear un registro en la tabla de reservas.

### Información de una funcionalidad

Cada funcionalidad debe contener:

1. **Nombre orientado a una acción.**
2. **Descripción en lenguaje simple.**
3. **Actor responsable o beneficiario.**
4. **Necesidad que resuelve.**
5. **Clasificación de alcance:** incluida en el MVP o planificada para después.
6. **Documento de requisitos verificables.**

### Relación con el MVP

La revisión del alcance muestra:

- Funcionalidades incluidas en el MVP.
- Funcionalidades planificadas para después.
- Actor relacionado con cada funcionalidad.

Mover una funcionalidad fuera del MVP no elimina su información ni sus requisitos.

---

## 8. Requisitos

### Objetivo

Un requisito debe convertir una funcionalidad en una condición concreta que pueda revisarse y comprobarse.

Los requisitos se editan como un documento Markdown dentro de cada funcionalidad. Esto permite leerlos como una especificación coherente y no como campos aislados.

### Estructura recomendada

Cada requisito debería contener siete elementos:

1. **Identificador:** código único y estable, por ejemplo `REQ-03`.
2. **Actor:** persona a la que pertenece el comportamiento.
3. **Intención:** qué necesita conseguir.
4. **Condición o contexto:** cuándo aplica.
5. **Comportamiento esperado:** qué debe permitir o impedir la aplicación.
6. **Resultado observable:** qué verá o recibirá el usuario.
7. **Criterio de aceptación:** cómo se comprobará que funciona.

### Plantilla en lenguaje simple

```markdown
## REQ-03 · Evitar reservas cruzadas

**Actor:** Cliente

**Funcionalidad:** Reservar una cita

**Necesidad:** Elegir un horario disponible sin crear un conflicto.

**Condición:** El cliente ha seleccionado un barbero, una fecha y una hora.

**Comportamiento esperado:** Antes de guardar la reserva, la aplicación verifica nuevamente que el horario siga disponible.

**Resultado observable:** Si está disponible, la cita queda registrada y se muestra una confirmación. Si ya está ocupado, la reserva no se guarda y se explica el conflicto.

**Criterio de aceptación:** Dado que otro cliente ocupó el horario, cuando se intenta confirmar la reserva, entonces la aplicación impide guardarla y solicita elegir otro horario.
```

### Reglas de redacción

Un requisito debe:

- Describir un solo comportamiento principal.
- Tener un actor y una funcionalidad de origen.
- Poder comprobarse mediante un resultado observable.
- Utilizar términos del negocio.
- Evitar detalles técnicos innecesarios.
- Separar hechos confirmados de propuestas de KOSMO.
- Marcar explícitamente la información pendiente.

Un requisito no debe:

- Utilizar expresiones ambiguas como “rápido”, “fácil” o “intuitivo” sin explicar cómo se comprobarán.
- Incluir varias capacidades no relacionadas.
- Inventar políticas, tiempos, precios o métricas.
- Describir componentes técnicos que el usuario no solicitó.
- Aplicarse automáticamente sin revisión.

### Ejemplo de mejora

#### Requisito ambiguo

> El cliente puede reservar una cita fácilmente.

#### Requisito verificable

> Dado un horario disponible, cuando el cliente confirma sus datos, entonces la aplicación registra la cita, bloquea ese horario para nuevas reservas y muestra una confirmación.

---

## 9. Cálculo del progreso de la Etapa 2

El 100% de la etapa se distribuye equitativamente entre los actores existentes.

Con tres actores:

```text
Actor 1: hasta 33,3%
Actor 2: hasta 33,3%
Actor 3: hasta 33,3%
```

Dentro de cada actor, sus funcionalidades se distribuyen de forma equitativa.

Cada funcionalidad alcanza:

- **50%** cuando tiene nombre y descripción.
- **50% adicional** cuando tiene requisitos documentados.
- **100%** cuando ambos componentes están completos.

Por lo tanto:

- Un actor sin funcionalidades aporta 0%.
- Una funcionalidad sin requisitos queda incompleta.
- Añadir un actor redistribuye el peso total.
- Añadir una funcionalidad incompleta reduce temporalmente el promedio del actor.

El desglose se consulta desde el porcentaje de progreso y se presenta en un popover para no desplazar el documento.

---

## 10. Asistente KOSMO

El asistente es global y conoce la etapa actual.

### Modo Preguntar

Permite:

- Resolver dudas.
- Explicar el contenido.
- Identificar información faltante.
- Comprender el alcance del MVP.
- Consultar por qué un requisito es ambiguo.

### Modo Ejecutar tarea

Permite:

- Solicitar cambios en lenguaje natural.
- Preparar una propuesta.
- Mostrar el artefacto afectado.
- Explicar el impacto.
- Aplicar el cambio únicamente después de la aprobación.

KOSMO nunca debe modificar automáticamente información confirmada.

---

## 11. Historial y trazabilidad

El historial se organiza por etapa y artefacto.

### Etapa 1

- Documento del negocio.
- Cambios de contenido.
- Cambios de estado.
- Aprobación.

### Etapa 2

- Actor.
- Funcionalidad.
- Documento de requisitos.
- Requisito específico.
- Alcance del MVP.

Cada entrada debe mostrar:

- Etapa.
- Artefacto afectado.
- Descripción del cambio.
- Autor o procedencia.
- Fecha y hora.
- Si fue una propuesta de KOSMO o una decisión del usuario.

---

## 12. Criterios para considerar completas las etapas

### Etapa 1 completa

- Existe un Documento del negocio.
- La idea, el público, el problema, el funcionamiento y la meta son comprensibles.
- Los pendientes están identificados.
- El documento está aprobado por el usuario.

### Etapa 2 completa

- Existe al menos un actor relacionado con el negocio.
- Cada actor tiene una necesidad clara.
- Cada actor relevante tiene funcionalidades.
- Cada funcionalidad tiene nombre y descripción.
- Cada funcionalidad incluida en el MVP tiene requisitos verificables.
- El alcance del MVP ha sido revisado.
- Las relaciones actor → funcionalidad → requisito son visibles.

---

## 13. Resultado esperado al finalizar la Etapa 2

Al terminar, el usuario debe poder explicar con sus propias palabras:

1. Qué problema resolverá la aplicación.
2. Quién la utilizará.
3. Qué podrá hacer cada actor.
4. Qué funcionalidades forman parte del MVP.
5. Qué comportamiento se espera de cada funcionalidad.
6. Cómo se comprobará cada requisito.
7. Qué información sigue pendiente.

El resultado todavía no es código. Es una base clara, aprobada y trazable para validar el comportamiento y preparar una implementación futura.

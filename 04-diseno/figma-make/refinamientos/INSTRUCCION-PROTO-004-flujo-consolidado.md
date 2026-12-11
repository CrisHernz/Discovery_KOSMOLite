---
artifact_id: "INSTRUCCION-PROTO-004"
artifact_type: "figma_make_instruction"
title: "Actualización — flujo consolidado P-00, brief WYSIWYG, roadmap por capas y vista previa"
version: "0.1.0"
status: draft
operation_mode: "update"
target_tool: "figma_make"
source_foundations: "FUNDAMENTOS-001"
source_screens: "PANTALLAS-001"
source_navigation_map: "MAPA-NAVEGACION-001"
related_changes: ["CAMBIO-DISENO-004", "CAMBIO-DISENO-005", "CAMBIO-DISENO-006"]
supersedes: "INSTRUCCION-PROTO-003"
source_prototype_id: "PROTOTIPO-001"
source_prototype_version: "0.1.0"
source_prototype_reference: "[Pendiente — Figma Make]"
target_prototype_version: "0.2.0"
created_at: "2026-11-11T00:00:00Z"
created_by: "opencode"
updated_at: "2026-11-11T00:00:00Z"
copied_at: null
copied_by: null
external_result_reference: null
evidence_origin: "mixed"
sources: ["PANTALLAS-001", "MAPA-NAVEGACION-001", "FUNDAMENTOS-001", "CAMBIO-DISENO-004", "CAMBIO-DISENO-005", "CAMBIO-DISENO-006"]
related_artifacts: ["PANTALLAS-001", "MAPA-NAVEGACION-001", "FUNDAMENTOS-001", "CAMBIO-DISENO-004", "CAMBIO-DISENO-005", "CAMBIO-DISENO-006", "PROTOTIPO-001", "PERSONA-001", "JOURNEY-001", "STORY-MAP-001", "MVP"]
tags: ["figma-make", "instruccion", "P-00", "wysiwyg", "capas", "acordeon", "preview"]

approval:
  required: true
  status: pending
  reviewed_by: null
  reviewed_at: null
  comments: "Borrador v0.1 derivado de CAMBIO-DISENO-006. No copiar en Figma Make hasta aprobar el brief de 6 bloques, el roadmap por capas, el acordeón de spec y el alcance de la vista previa. La barbería se trata como contenido de ejemplo de P-06."
  requested_changes: []

change_history:
  - version: "0.1.0"
    changed_at: "2026-11-11T00:00:00Z"
    changed_by: "opencode"
    change_description: "Se crea la instrucción consolidada con P-00, brief WYSIWYG de 6 bloques, roadmap por capas, spec en acordeón, EARS plegado, P-05 Implementación y P-06 Vista previa. Incluye un bloque separado para la app de barbería como contenido de ejemplo."
    previous_status: "draft"
---

# INSTRUCCION-PROTO-004 — Flujo consolidado

## Cómo usar este artefacto

1. Usa el **Bloque A** para actualizar el prototipo de KOSMO (P-00 a P-06).
2. Usa el **Bloque B** solo para la vista previa de ejemplo de barbería en P-06.
3. Copia lo que está entre `--- COPIAR DESDE AQUÍ ---` y `--- FIN ---`.
4. No copies las secciones internas de registro.
5. Antes de copiar, verifica que el bloque no tenga IDs internos ni rutas del repositorio.

> **Supuesto explícito:** KOSMO es la herramienta de autoría; la app de barbería es el contenido de ejemplo que se ve en P-06. Si el objetivo fuese prototipar directamente la app de barbería, el Bloque B se usaría como prompt principal y este supuesto debería corregirse en `CAMBIO-DISENO-006`.

---

# Bloque A — Actualización de KOSMO

--- COPIAR DESDE AQUÍ ---

# Actualización del prototipo en Figma Make — KOSMO P-00 a P-06

Trabaja sobre el prototipo existente de KOSMO. No lo reconstruyas desde cero ni crees una versión paralela. Conserva el sistema visual, la navegación por estado y los estados ya definidos. Actualiza solo lo que se indica.

## 1. Principios de la actualización

- KOSMO es una herramienta para que un ciudadano desarrollador convierta una idea en un producto validable.
- El ciudadano no programa y no debe aprender sintaxis técnica.
- La IA propone; el ciudadano decide. Ninguna sugerencia reemplaza texto sin “Aceptar sugerencia” o “Deshacer”.
- El flujo no muestra código ni despliegue. La vista previa es una simulación interactiva.
- La app de barbería es el contenido de ejemplo de la vista previa; no es el producto KOSMO.

## 2. Estado actual que debes conservar

- **P-01 Proyectos:** listado, creación y continuación de proyectos.
- **Sistema visual:** colores, tipografía, espaciado, radios, sombras y accesibilidad de `FUNDAMENTOS-001`.
- **Navegación:** sidebar persistente, navegación por estado sin rutas URL y retornos sin pérdida de trabajo.
- **Estados:** guardado, validación, error, carga, vacío, éxito y confirmación.
- **Panel de IA:** estados de propuesta, confirmación, error y pendiente.
- **P-01 no se rediseña.**

## 3. Flujo que debes implementar

```text
P-01 Proyectos
  → P-00 Captura de la Idea
    → P-02 Brief de Negocio (WYSIWYG)
      → P-03 Roadmap por capas
        ⇄ P-04 Spec en acordeón
          → P-05 Implementación
            → P-06 Vista previa
```

Reglas de navegación:

- P-04 no es una página nueva: es una tarjeta expandida dentro de P-03.
- P-05 no es un overlay de revisión: es la pantalla de Implementación.
- P-06 no muestra código, URL ni botón de publicar.
- Volver atrás conserva el trabajo escrito.
- Una tarjeta bloqueada no navega.

## 4. P-00 — Captura de la Idea

Crea una pantalla de entrada después de P-01.

**Layout:**
- una sola columna central, sin formulario de título ni descripción;
- sidebar persistente;
- título “Cuéntanos tu idea”;
- textarea grande con placeholder: “Ejemplo: Tengo una barbería. Actualmente anoto las citas en un cuaderno y a veces se me cruzan los horarios...”;
- ayuda: “No necesitas títulos ni términos técnicos. Escribe como se lo contarías a otra persona”;
- acción principal: “Empezar con IA ✨”;
- acción secundaria: “Escribir sin IA”.

**Al pulsar “Empezar con IA”:**
1. Muestra estados de análisis: “Identificando actores clave...”, “Extrayendo reglas de negocio...”, “Preparando el brief...”.
2. Abre P-02 con el brief pre-poblado al 80%.
3. Marca como `Supuesto` todo dato que la IA haya inferido y no esté en el texto.
4. Permite revisar, corregir y deshacer.

**Estados:** default, escribiendo, cargando, error, éxito.
**Accesibilidad:** label visible, foco inicial, mensajes de carga anunciados, contraste AA, objetivos de 44×44 px.

## 5. P-02 — Brief de Negocio WYSIWYG

Convierte P-02 en un editor de documento, no en un formulario rígido.

**Estructura visible — exactamente 6 bloques:**

1. Visión.
2. Problema a resolver.
3. Actores.
4. Propuesta de valor.
5. Reglas de negocio.
6. Alcance: Incluido / Excluido / Futuro potencial.

**Opcionales dentro de los bloques:**
- Metas y señales de éxito, dentro de Visión.
- Restricciones y supuestos, dentro de Visión o Reglas.
- Glosario, en un panel “Contexto opcional”.

No añadas bloques laterales adicionales.

**Comportamiento WYSIWYG:**
- El área principal es editable como documento.
- El ciudadano puede escribir, pegar, usar listas y viñetas.
- La barra lateral muestra los 6 bloques y su estado de completitud.
- Cada bloque tiene estado `Confirmado`, `Supuesto` o `Pendiente`.
- “Mejorar con IA” abre un panel lateral con una propuesta y un diff.
- Acciones del copiloto: “Aceptar sugerencia”, “Editar”, “Deshacer”.
- La IA nunca sobrescribe información confirmada sin aprobación.

**Alcance parseable:**
- “Incluido” debe contener viñetas independientes; cada una se convertirá en una tarjeta del roadmap.
- “Excluido” debe contener al menos una viñeta.
- “Futuro potencial” es opcional.
- Muestra la ayuda: “Cada funcionalidad incluida será una tarjeta del roadmap”.

**Compuerta para continuar:**
- los 6 bloques tienen contenido;
- “Incluido” tiene al menos 2 ítems;
- “Excluido” tiene al menos 1 ítem.
- Si falta algo, muestra qué falta y un enlace al bloque. No habilites “Continuar” hasta cumplirla.

**Estados del documento:** Borrador, En revisión, Aprobado.
**Edición posterior:** si se edita un brief aprobado, vuelve a `En revisión` y las specs afectadas se marcan `Requiere revisión`.
**Microcopy:** “Escribe como si se lo contaras a otra persona”; “La IA propone; tú decides”.

## 6. P-03 — Roadmap por capas

Convierte P-03 en una lista vertical por capas. No uses un grafo ni un cronograma.

**Capas:**
- 🟢 Cimientos.
- 🟡 Operación.
- 🔵 Resultados.

**Generación de tarjetas:**
- Una tarjeta por cada ítem de “Incluido” en P-02.
- No inventes módulos que no existan en el brief.
- Si no hay ítems, muestra un estado vacío con enlace a P-02.

**Cada tarjeta muestra:**
- nombre del módulo;
- propósito breve;
- origen en el brief;
- estado: `Bloqueado`, `Disponible`, `En definición`, `En revisión`, `Aprobado`;
- dependencias: “Depende de: [módulo]”, “Desbloquea: [módulo]” o “Sin dependencias”;
- avance de specs aprobadas;
- marca `MVP` si corresponde.

**Bloqueo y desbloqueo:**
- Una tarjeta bloqueada muestra candado y “Se desbloquea al aprobar [Nombre de la spec]”.
- “Aprobar Roadmap” valida el orden y desbloquea la Capa 1.
- Aprobar una spec desbloquea la siguiente capa.
- No uses arrastrar y soltar para cambiar dependencias.

**Prohibido:** fechas, estimaciones, esfuerzo, costos, cronograma y porcentajes de tiempo.

**Microcopy:** “Este orden es una propuesta lógica, no un cronograma”.

## 7. P-04 — Spec en acordeón

La spec se expande dentro de P-03. No crees una página separada ni una ruta nueva.

**Al expandir una tarjeta:**
- el resto de la lista permanece visible pero atenuado;
- la tarjeta muestra un encabezado con nombre, estado y dependencias;
- aparece el contenido de la spec.

**Contenido visible:**
1. Overview de una frase.
2. Job Stories: “Cuando [situación], quiero [acción] para [beneficio]”.
3. Criterios de aceptación en lenguaje natural.
4. Reglas de negocio heredadas del brief, marcadas como heredadas.
5. EARS plegado en “Ver sintaxis técnica”.
6. Acciones: “Guardar borrador”, “Guardar y Aprobar”, “Pedir ayuda a la IA”.

**EARS:**
- Permanece plegado por defecto.
- Al abrirlo, muestra el patrón como etiqueta (evento, estado, comportamiento no deseado, característica opcional, ubicuo) y los campos técnicos.
- No lo conviertas en la capa principal.
- No inventes “cinco estados EARS”: los patrones son clases de requisito.

**Aprobación:**
- “Guardar y Aprobar” contrae la tarjeta, muestra ✅ y desbloquea la siguiente capa.
- Si se edita una spec aprobada, vuelve a `En revisión`.
- No permitas aprobar con criterios vacíos.

**Copiloto:**
- Sugiere borradores de Job Stories, criterios y EARS.
- Muestra propuesta y diff.
- Exige aceptar o deshacer.
- No sobrescribe reglas heredadas.

## 8. P-05 — Implementación

Crea P-05 como pantalla de implementación, no como revisión final.

**Contenido:**
- progreso general y por módulo;
- tareas propuestas por KOSMO, agrupadas por módulo y spec;
- estado de cada tarea: `Pendiente`, `En curso`, `Completada`;
- botón “Ver Vista Previa de [Módulo]” cuando las tareas del módulo estén completas;
- nota visible: “Las tareas las propone KOSMO; no se editan”.

**Reglas:**
- Las tareas son de solo lectura.
- No permitas crearlas, editarlas, eliminarlas ni reordenarlas.
- No muestres dependencias entre tareas.
- No muestres código ni URL.
- Incluye la nota: “El despliegue queda para una etapa posterior”.

## 9. P-06 — Vista previa

Crea P-06 como simulación interactiva del módulo.

**Contenido:**
- interfaz de ejemplo del producto que el ciudadano quiere crear;
- permite probar al menos una validación definida en la spec;
- estados de éxito, error, vacío y carga;
- datos de ejemplo marcados como ejemplo;
- retorno a P-05 sin perder estado.

**Prohibido:**
- mostrar código;
- publicar o desplegar;
- editar la spec desde aquí;
- prometer una URL.

**Microcopy:** “Esto es una vista previa generada a partir de la spec”; “El despliegue queda para una etapa posterior”.

## 10. Contenido de ejemplo para P-06 — barbería

La vista previa usa una app de gestión de barbería como ejemplo. Incluye:

- Dashboard con citas de hoy, ingresos del día y ocupación.
- Clientes: listado, búsqueda, alta y edición; teléfono obligatorio y sin duplicados.
- Citas: agenda por día, barbero y estado; alta, reprogramación y cancelación.
- Facturas: listado y generación desde una cita completada.
- Estados: carga, vacío, error y éxito.
- Validaciones visibles: teléfono obligatorio, cliente duplicado, cita solapada.

No incluyas WhatsApp, pagos en línea, multi-sucursal, fidelización ni despliegue.

## 11. Criterios de aceptación de la actualización

1. P-00 permite escribir la idea en una sola caja de texto y abrir P-02 con IA o sin IA.
2. P-02 se percibe como WYSIWYG con 6 bloques, no como formulario.
3. La compuerta exige 6 bloques, ≥2 incluidos y ≥1 excluido.
4. La IA propone y el ciudadano acepta, edita o deshace.
5. P-03 genera una tarjeta por ítem incluido y muestra capas/dependencias.
6. Las tarjetas bloqueadas no se abren.
7. “Aprobar Roadmap” desbloquea la Capa 1.
8. P-04 se expande en la misma pantalla y muestra Job Stories/criterios.
9. EARS está plegado en “Ver sintaxis técnica”.
10. Aprobar una spec contrae la tarjeta y desbloquea la siguiente capa.
11. P-05 muestra tareas y progreso de solo lectura.
12. P-06 permite probar el comportamiento y al menos una validación.
13. No se muestra código ni despliegue.
14. P-01 y el sistema visual se conservan.

--- FIN ---

---

# Bloque B — Prompt de la app de barbería para P-06

> Úsalo solo si necesitas regenerar la vista previa de ejemplo. No reemplaza la interfaz de KOSMO.

--- COPIAR DESDE AQUÍ ---

# Prompt para Figma Make — App web de gestión de barbería (ejemplo de KOSMO Lite)

Genera una aplicación web completa y funcional para gestionar una barbería. Es una vista previa de ejemplo; no incluyas código visible, publicación ni despliegue.

## Estilo visual

- Azul profundo `#1A365D` como color principal.
- Fondo claro `#F7FAFC`.
- Tarjetas blancas con sombra suave.
- Sidebar fijo de 240 px.
- Tipografía sans-serif legible.
- Estados de éxito, error, vacío y carga visibles.
- Accesibilidad AA: contraste, foco visible, labels y objetivos de 44×44 px.

## Navegación

Sidebar con:
1. Dashboard.
2. Clientes.
3. Citas.
4. Facturas.

## Pantallas

### Dashboard

- Tarjetas: citas de hoy, ingresos del día, ocupación.
- Lista de próximas citas.
- Estado vacío si no hay citas.

### Clientes

- Tabla o lista con nombre, teléfono y última visita.
- Búsqueda.
- Alta y edición.
- Validación: teléfono obligatorio.
- Validación: no permitir teléfono duplicado.
- Estado vacío.

### Citas

- Agenda por día.
- Filtro por barbero.
- Alta de cita con cliente, servicio, barbero, fecha y hora.
- Validación: no permitir dos citas del mismo barbero en el mismo horario.
- Estados: pendiente, completada, cancelada.
- Reprogramación y cancelación.

### Facturas

- Listado de facturas.
- Generación desde una cita completada.
- Datos del cliente y servicio.
- Estado vacío.

## Datos de ejemplo

- 3 barberos.
- 6 servicios.
- 8 clientes.
- Citas en distintos estados.

## Reglas

- No incluyas WhatsApp.
- No incluyas pagos en línea.
- No incluyas multi-sucursal.
- No incluyas fidelización.
- No incluyas despliegue.
- Todos los datos son de ejemplo.

--- FIN ---

---

## Registro interno del cambio

### Artefactos afectados

- `PANTALLAS-001` §10: flujo consolidado.
- `MAPA-NAVEGACION-001` v1.3.0: P-00 y acordeón.
- `PERSONA-001` v0.2.0: contexto del flujo y perfiles de ejemplo.
- `JOURNEY-001` v0.3.0: journey consolidado y de barbería.
- `STORY-MAP-001` v0.3.0: HISTORIA-025–HISTORIA-040 y ejemplo.
- `MVP` v0.2.0: alcance con vista previa, sin código ni despliegue.
- `CAMBIO-DISENO-004` v0.6.0: brief de 6 bloques.
- `CAMBIO-DISENO-005` v0.4.0: roadmap por capas y acordeón.
- `CAMBIO-DISENO-006` v0.1.0: consolidación.

### Verificación antes de aprobar

1. Confirmar que P-04 es acordeón y no ruta.
2. Confirmar que P-05 es Implementación y no overlay.
3. Confirmar que EARS está plegado.
4. Confirmar que la compuerta es 6 bloques + 2 incluidos + 1 excluido.
5. Confirmar que el roadmap no tiene fechas ni estimaciones.
6. Confirmar que la vista previa no muestra código ni despliegue.
7. Confirmar que la barbería es ejemplo y no cambia el alcance de KOSMO.

### Preguntas abiertas

- ¿La app de barbería es solo P-06 o el producto completo que debe prototiparse?
- ¿El PO aprueba la compuerta 2+1 y el brief de 6 bloques?
- ¿El PO acepta que EARS quede plegado?
- ¿La trazabilidad contextual por etapa reemplaza la matriz global?

### Límites

- No hay evidencia de uso del flujo con citizen developers.
- La instrucción no se ha copiado en Figma Make.
- No existe `PROTOTIPO-002`.
- La vista previa no es código real ni despliegue.

## Reglas

1. No se copia en Figma Make sin aprobación.
2. No se reconstruye el prototipo.
3. No se cambia P-01.
4. No se amplía el alcance de KOSMO.
5. No se inventan datos, métricas ni tareas.
6. La barbería es contenido de ejemplo.
7. La IA no sobrescribe sin aprobación.
8. La vista previa no promete despliegue.

## Relaciones

- Pantallas: `PANTALLAS-001`
- Mapa navegacional: `MAPA-NAVEGACION-001`
- Fundamentos: `FUNDAMENTOS-001`
- Cambios: `CAMBIO-DISENO-004`, `CAMBIO-DISENO-005`, `CAMBIO-DISENO-006`
- Prototipo: `PROTOTIPO-001`
- Persona: `PERSONA-001`
- Journey: `JOURNEY-001`
- Story Map: `STORY-MAP-001`
- MVP: `MVP`
- Iteración: `ITERACION-005`

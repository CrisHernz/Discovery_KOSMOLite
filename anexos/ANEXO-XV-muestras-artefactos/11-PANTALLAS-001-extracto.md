# PANTALLAS-001 — Extracto de la sección 10

> Copia literal de las líneas 1137–1318 de `04-diseno/pantallas/PANTALLAS-001.md` (v0.4.0). El archivo completo está en el repositorio; este extracto reúne la consolidación del 2026-11-11: P-00, brief WYSIWYG, roadmap por capas, especificación en acordeón, implementación y vista previa.

## 10. Consolidación de diseño 2026-11-11 — P-00, brief WYSIWYG, roadmap por capas y spec en acordeón

> **Estado:** propuesta de diseño derivada de `CAMBIO-DISENO-006`. Prevalece sobre la sección 9 para P-00, P-02, P-03, P-04, P-05 y P-06. No está aprobada ni aplicada al prototipo. El dominio de barbería es un ejemplo; no cambia el objetivo de KOSMO.

### 10.1 Decisiones que gobiernan el flujo

| Decisión | Efecto en la interfaz |
|----------|-----------------------|
| P-00 es una caja de texto | No hay formulario de título/descripción; la IA extrae el contexto y pre-puebla el brief |
| El brief es WYSIWYG | Barra lateral de bloques + área de escritura; el ciudadano escribe en lenguaje natural |
| El brief tiene 6 bloques | Visión, Problema, Actores, Propuesta de valor, Reglas de negocio y Alcance |
| El roadmap usa capas | Cimientos, Operación y Resultados; sin fechas ni estimaciones |
| La spec es un acordeón | P-04 se expande dentro de P-03; no es una página separada |
| EARS va plegado | La capa visible es Job Story + criterios; “Ver sintaxis técnica” muestra EARS |
| El copiloto es contextual | Propone, muestra diff y exige “Aceptar sugerencia” o “Deshacer” |
| P-05 es Implementación | Tareas, progreso y acceso a vista previa; no es una revisión final separada |
| P-06 es Vista previa | Simulación interactiva por módulo; sin código ni despliegue |

**Flujo consolidado:**

```text
P-01 Proyectos
  → P-00 Captura de la Idea
    → P-02 Brief de Negocio (WYSIWYG)
      → P-03 Roadmap de módulos (capas)
        ⇄ P-04 Especificación (acordeón)
          → P-05 Implementación
            → P-06 Vista previa
```

### 10.2 P-00 — Captura de la Idea

- **Objetivo:** convertir la idea inicial en un texto lo bastante rico para pre-poblar el brief.
- **Entrada:** P-01, después de crear o abrir un proyecto.
- **Salida:** P-02 con el brief pre-poblado; el ciudadano revisa y corrige.
- **Layout:** una sola área central; sin formulario de título ni descripción; sidebar persistente.
- **Contenido:**
  - título “Cuéntanos tu idea”;
  - textarea grande con placeholder inspirador: “Ejemplo: Tengo una barbería. Actualmente anoto las citas en un cuaderno y a veces se me cruzan los horarios...”;
  - ayuda breve: “No necesitas títulos ni términos técnicos. Escribe como se lo contarías a otra persona”;
  - acción principal “Empezar con IA ✨”;
  - acción secundaria “Escribir sin IA”.
- **Estados:** default, escribiendo, cargando (“Identificando actores clave...”, “Extrayendo reglas de negocio...”, “Preparando el brief...”), error y success.
- **Interacciones:** “Empezar con IA” analiza el texto y abre P-02; “Escribir sin IA” abre P-02 vacío. Si el texto es demasiado corto, se pide ampliar sin bloquear.
- **Accesibilidad:** textarea con label visible; foco inicial; mensajes de carga anunciados; contraste AA; 44×44 px.
- **Criterios:**
  1. No se pide título antes de escribir.
  2. La idea se captura en una sola caja de texto.
  3. La IA muestra un estado de análisis comprensible.
  4. P-02 se abre pre-poblado o vacío según la acción.
  5. No se inventan datos que el ciudadano no escribió; los agregados por IA se marcan como `Supuesto`.

### 10.3 P-02 — Brief de Negocio (WYSIWYG)

- **Objetivo:** documentar el negocio con un mínimo suficiente y un alcance parseable.
- **Entrada:** P-00 o un proyecto existente.
- **Salida:** P-03 Roadmap si la compuerta se cumple.
- **Estructura visible:** barra lateral con 6 bloques exactos:
  1. Visión.
  2. Problema a resolver.
  3. Actores.
  4. Propuesta de valor.
  5. Reglas de negocio.
  6. Alcance: Incluido / Excluido / Futuro potencial.
- **Contenido opcional dentro de los bloques:** metas y señales de éxito en Visión; restricciones y supuestos en Visión/Reglas; glosario en un panel “Contexto opcional”. No se añaden bloques laterales.
- **Comportamiento WYSIWYG:** el área principal es editable; el ciudadano puede escribir, pegar, usar listas y viñetas; la IA no reemplaza el texto, solo propone.
- **Viñetas de alcance:** en “Incluido”, cada funcionalidad debe escribirse como una viñeta independiente (ej. “Registrar clientes”, “Agendar citas”). Son la fuente del roadmap.
- **Copiloto:** panel lateral con “Mejorar con IA”; muestra propuesta y diff; acciones “Aceptar sugerencia”, “Editar” y “Deshacer”.
- **Compuerta:** “Continuar” se habilita con los 6 bloques con contenido, al menos 2 ítems en “Incluido” y 1 en “Excluido”. Si falta, se muestra qué falta y un enlace al bloque.
- **Estados:** Borrador, En revisión, Aprobado; por ítem: Confirmado, Supuesto, Pendiente.
- **Microcopy:** “Escribe como si se lo contaras a otra persona”; “Cada funcionalidad incluida será una tarjeta del roadmap”; “La IA propone; tú decides”.
- **Accesibilidad:** sidebar navegable por teclado; editor con estructura semántica; estados con texto e icono; foco visible; AA.
- **Criterios:**
  1. Se percibe como editor, no como formulario rígido.
  2. Los 6 bloques son visibles y editables.
  3. “Incluido” exige viñetas y alimenta el roadmap.
  4. La compuerta exige 6 bloques, 2 incluidos y 1 excluido.
  5. La IA nunca sobrescribe sin aprobación.
  6. Editar después de aprobar devuelve a “En revisión”.

### 10.4 P-03 — Roadmap de módulos por capas

- **Objetivo:** convertir las viñetas incluidas en módulos/specs ordenados por dependencia y valor.
- **Entrada:** P-02 aprobado.
- **Salida:** P-04 en acordeón; P-05 cuando todas las specs del alcance estén aprobadas.
- **Layout:** lista vertical por capas: 🟢 Cimientos, 🟡 Operación, 🔵 Resultados. Cada capa contiene tarjetas; no hay grafo ni cronograma.
- **Generación:** una tarjeta por ítem de “Incluido”; si el brief no tiene ítems, estado vacío y enlace a P-02; no se inventan módulos.
- **Dependencias:** se asignan desde el orden lógico y se muestran como texto: “Depende de: [módulo]”, “Desbloquea: [módulo]” o “Sin dependencias”.
- **Tarjeta bloqueada:** candado + “Se desbloquea al aprobar [Nombre de la spec]”; no se puede abrir la spec.
- **Acción de capa:** “Aprobar Roadmap” valida el orden y desbloquea la Capa 1. Aprobar una spec desbloquea la siguiente capa.
- **Contenido de tarjeta:** nombre, propósito breve, origen en el brief, estado (`Bloqueado`, `Disponible`, `En definición`, `En revisión`, `Aprobado`), dependencias, avance y marca `MVP`.
- **Estados:** default, empty, loading, error, roadmap_approved, layer_unlocked, spec_approved, requires_review.
- **Microcopy:** “Este orden es una propuesta lógica, no un cronograma”; “Cada tarjeta sale de una funcionalidad incluida”; “Aprueba el roadmap para empezar por los cimientos”.
- **Accesibilidad:** capas con encabezados reales; candados con texto alternativo; dependencias en texto; foco visible; AA.
- **Criterios:**
  1. El roadmap es una lista vertical por capas, no un grafo.
  2. Las tarjetas salen de “Incluido”; no se inventan módulos.
  3. Las dependencias se leen entre specs.
  4. Las tarjetas bloqueadas no se abren.
  5. “Aprobar Roadmap” desbloquea la Capa 1.
  6. Aprobar una spec desbloquea la siguiente capa.
  7. No hay fechas, esfuerzo ni costos.

### 10.5 P-04 — Especificación en acordeón

- **Objetivo:** detallar una spec sin perder el contexto del roadmap.
- **Entrada:** tarjeta disponible en P-03.
- **Comportamiento:** la tarjeta se expande en la misma pantalla; el resto de la lista permanece visible pero atenuado. No hay página nueva ni ruta separada.
- **Contenido:**
  - overview de una frase;
  - Job Stories: “Cuando [situación], quiero [acción] para [beneficio]”;
  - criterios de aceptación en lenguaje natural;
  - reglas de negocio heredadas del brief;
  - EARS plegado en “Ver sintaxis técnica”; el patrón se infiere y se muestra como etiqueta;
  - acciones “Guardar borrador”, “Guardar y Aprobar”, “Pedir ayuda a la IA”.
- **Copiloto:** sugiere borradores de historias y criterios; el ciudadano edita o pide cambios en el chat lateral; nunca sobrescribe sin aprobación.
- **Aprobación:** “Guardar y Aprobar” contrae la tarjeta, muestra ✅ y desbloquea la siguiente capa. Editar después de aprobar devuelve a “En revisión”.
- **Estados:** colapsada, expandida, editando, con sugerencia IA, guardando, error, aprobada.
- **Microcopy:** “EARS es la sintaxis técnica; puedes trabajar con Job Stories y criterios”; “Esta spec desbloquea [módulo]”; “La IA propone, tú apruebas”.
- **Accesibilidad:** acordeón con `aria-expanded`; foco al abrir/cerrar; EARS plegado no oculta el criterio visible; AA.
- **Criterios:**
  1. La spec se abre en la misma pantalla.
  2. Se ven overview, Job Stories y criterios.
  3. EARS está plegado y no es la capa principal.
  4. Las reglas del brief se muestran como heredadas.
  5. Aprobar contrae la tarjeta y desbloquea la siguiente capa.
  6. No se pierde el contexto del roadmap.

### 10.6 P-05 — Implementación

- **Objetivo:** mostrar el avance de construcción y habilitar la vista previa por módulo.
- **Entrada:** todas las specs del alcance aprobadas.
- **Contenido:** progreso simplificado (“Generando base de datos... ✅”, “Creando pantalla de registro... ⏳”), tareas agrupadas por módulo/spec, estado (`Pendiente`, `En curso`, `Completada`) y botón “Ver vista previa de [Módulo]” cuando las tareas del módulo estén completas.
- **Reglas:** las tareas las propone KOSMO; el ciudadano no las crea, edita ni elimina. No se muestran dependencias entre tareas.
- **Estados:** empty, loading, in_progress, module_ready, completed, error.
- **Microcopy:** “Las tareas las propone KOSMO; no se editan”; “El despliegue queda para una etapa posterior”.
- **Accesibilidad:** progreso con texto y valor, no solo color; lista semántica; AA.
- **Criterios:**
  1. Se ve el progreso por módulo.
  2. Las tareas son de solo lectura.
  3. “Ver vista previa” se habilita por módulo completado.
  4. No hay despliegue ni URL.

### 10.7 P-06 — Vista previa interactiva

- **Objetivo:** probar el comportamiento observable del módulo y sus validaciones.
- **Entrada:** “Ver vista previa de [Módulo]” desde P-05.
- **Contenido:** simulación de la interfaz del producto (ej. barbería: registrar cliente, agendar cita, generar factura); estados de éxito, error y vacío; validaciones definidas en la spec (ej. teléfono obligatorio, duplicados).
- **Reglas:** no se muestra código; no se despliega; no se edita la spec desde aquí; se puede volver a P-05 sin perder estado.
- **Estados:** default, empty, validation_error, success, loading, error.
- **Microcopy:** “Esto es una vista previa generada a partir de la spec”; “El despliegue queda para una etapa posterior”; “Prueba el flujo y observa las validaciones”.
- **Accesibilidad:** la simulación mantiene foco, teclado y contraste; mensajes de error asociados al campo; AA.
- **Criterios:**
  1. La vista previa es interactiva.
  2. Permite probar al menos una validación.
  3. No muestra código ni botón de publicar.
  4. Volver a P-05 conserva el estado.
  5. Los datos de ejemplo están marcados como ejemplo.

### 10.8 Compuertas y trazabilidad del flujo consolidado

| Transición | Condición | Si no se cumple |
|------------|-----------|-----------------|
| P-00 → P-02 | Idea escrita o “Escribir sin IA” | “Cuéntanos tu idea para empezar” |
| P-02 → P-03 | 6 bloques con contenido + ≥2 incluidos + ≥1 excluido | “Completa el alcance para generar el roadmap” |
| P-03 → P-04 | Roadmap aprobado y tarjeta disponible | “Aprueba el roadmap para desbloquear” |
| P-04 → P-03 | Guardar y Aprobar o cerrar | Conserva el estado |
| P-03 → P-05 | Todas las specs del alcance aprobadas | “Aprueba las specs pendientes” |
| P-05 → P-06 | Tareas del módulo completadas | “La vista previa estará disponible al completar el módulo” |
| P-06 → P-05 | Volver | Conserva el estado |
| Brief editado | P-02 vuelve a En revisión | P-03 marca specs afectadas como “Requiere revisión” |

**Trazabilidad contextual:** cada spec muestra su origen en el brief; cada Job Story muestra su spec; cada criterio muestra su Job Story; cada tarea muestra su spec. No se crea una matriz global. Q-SDD-08 se resuelve como trazabilidad por etapa + resumen de cobertura en P-05.

**Límites:**

- Q-SDD-04 se resuelve por decisión de diseño: EARS plegado; no es una validación con el PO.
- Los perfiles, journey y story map de barbería son hipótesis de dominio; no son evidencia de usuarios.
- La vista previa no es código real ni despliegue.
- El flujo no se ha probado con citizen developers.
- `PROTOTIPO-002`, `ANALISIS-PROTO-002` y `PLAN-PRUEBA-002` siguen pendientes.


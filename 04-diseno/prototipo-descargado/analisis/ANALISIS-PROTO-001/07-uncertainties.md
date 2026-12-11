# 07 — Incertidumbres y limitaciones

## Limitaciones del análisis

1. **Sin inspección visual.** No se ejecutó la aplicación ni se abrió en navegador. Layout, responsive, foco, contraste y comportamiento real no están verificados.
2. **Sin interacción real.** Los estados se deducen del código; no se probaron clics, formularios, solicitudes ni persistencia.
3. **Sin evaluación de usabilidad.** Este documento no contiene hallazgos ni recomendaciones de UX.

## Incertidumbres estructurales

1. **Navegación sin router.** No hay rutas URL ni historial del navegador. Recargar vuelve a `Home`; no existen enlaces profundos ni rutas protegidas.
2. **Proyecto nuevo no persiste.** El flujo de creación captura nombre, descripción e idea, pero no agrega un proyecto a la lista de `Home`; al confirmar abre el workspace con el contexto fijo “Barbería” (`src/App.tsx:3880-3904`).
3. **Datos fijos en el workspace.** La barra lateral y el encabezado muestran “Barbería” independientemente del proyecto abierto (`src/App.tsx:850-892`, `2947-2950`).
4. **Nombre y descripción inconsistentes.** El proyecto inicial se llama “Ferretería” pero su descripción y todo el contenido hablan de una barbería (`src/App.tsx:513-524`).
5. **Etapa 3 estática.** Las secciones de “Escenarios”, “Reglas”, “Especificaciones” y “Preparación” son contenido fijo; no existen formularios específicos para crear escenarios, reglas o especificaciones (`src/App.tsx:390-435`, `3105-3227`).
6. **Revisión final como modal.** `P-05` se implementa como `OVL-016` sobre el workspace, no como pantalla independiente. Además puede abrirse desde `PANTALLA-PROTO-003` sin pasar por `PANTALLA-PROTO-004` (`src/App.tsx:2885-2888`, `3779-3860`).
7. **Salto por toast.** El botón “Revisar ahora” del aviso de impacto cambia a `stage = 2` sin guardas (`src/App.tsx:3870-3874`).
8. **Asistente simulado.** `AiDrawer` genera respuestas y propuestas fijas según la etapa; no hay modelo, API ni aplicación real de cambios fuera de los handlers locales (`src/App.tsx:895-1102`).
9. **Editor de requisitos.** `RequirementsDrawer` permite editar el documento, pero el “documento” es una lista de cadenas; no hay validación semántica de los requisitos (`src/App.tsx:2181-2600`).
10. **Overlays sin focus trap.** `Modal` usa `role="dialog"` y `aria-modal`, pero no implementa trampa de foco ni restauración de foco; no se verificó accesibilidad (`src/App.tsx:465-502`).
11. **`index.html` no es pantalla.** El candidato automático `CAND-PANTALLA-PROTO-001` corresponde al shell de Vite, no a una vista.
12. **Cobertura de historias no evaluada.** No se comparó la implementación con `STORY-MAP-001`; este análisis no afirma cobertura de MVP ni de historias.

## Preguntas pendientes

- ¿El prototipo se generó a partir de `INSTRUCCION-PROTO-002` o de una variante posterior?
- ¿La edición inline de la Etapa 1 sustituye intencionalmente a los popups O-05/O-09 de `PANTALLAS-001`?
- ¿La Etapa 3 se completará con formularios específicos o se mantendrá como documento estático?
- ¿El flujo de proyecto nuevo debe persistir el proyecto y su nombre en `Home`?
- ¿La revisión final debe ser una pantalla independiente o un modal?

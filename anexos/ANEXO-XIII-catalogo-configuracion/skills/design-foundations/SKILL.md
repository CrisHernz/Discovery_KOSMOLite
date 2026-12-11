---
name: design-foundations
metadata:
  framework_stage: design
  human_centered_activity: design_solution
description: "Crea fundamentos visuales consolidados (FUNDAMENTOS): paleta aproximada, tipografía, accesibilidad y tokens. ISO Fase 3. Úsalo cuando existan dirección visual y moodboard aprobados para formalizar los fundamentos visuales antes de las pantallas."
---

# Design Foundations

Crea un único artefacto de fundamentos visuales consolidados, trazable a moodboard, personas y restricciones.

## Propósito

Formalizar las decisiones visuales del moodboard en fundamentos reutilizables: paleta aproximada, tipografía, accesibilidad y tokens, con origen y justificación.

## Cuándo utilizar

- Después de tener dirección visual aprobada (`DIRECCION-VISUAL-NNN`), si aplica
- Después de tener moodboard aprobado (`MOODBOARD-NNN`)
- Para definir paleta, tipografía, accesibilidad y tokens en un solo artefacto
- Antes de crear o actualizar pantallas (`PANTALLAS-NNN`)

## Actividad de DCU relacionada

**Proponer soluciones de diseño** — formalizar decisiones visuales en fundamentos reutilizables.

## Entradas obligatorias

- Moodboard aprobado (`MOODBOARD-NNN`)
- Personas relacionadas (`PERSONA-NNN`)
- Plataformas y contexto de uso
- Condiciones de accesibilidad de Personas

## Entradas opcionales

- Dirección visual aprobada (`DIRECCION-VISUAL-NNN`)
- Restricciones de marca
- Restricciones tecnológicas
- Referencias del moodboard
- Herramientas existentes para aproximar color y tipografía

## Precondiciones

1. Moodboard aprobado.
2. Personas con condiciones de accesibilidad documentadas.
3. Restricciones conocidas registradas.

Si falta una entrada obligatoria:
- No inventar decisiones.
- Registrar la ausencia.
- Formular una pregunta pendiente.
- Mantener el artefacto en `draft`.

## Fuentes permitidas

- Moodboard aprobado (inferred)
- Dirección visual aprobada (inferred)
- Personas (inferred)
- Restricciones de marca (documented)
- WCAG 2.2 (regulated)
- Herramientas y referencias externas (documented)
- NO se permiten inferencias del modelo como fuente primaria

## Procedimiento paso a paso

### 1. Verificar entradas

Comprobar que existen y están aprobados:
- Moodboard (`MOODBOARD-NNN`)
- Personas (`PERSONA-NNN`)
- Dirección visual (`DIRECCION-VISUAL-NNN`), si aplica

### 2. Leer restricciones del proyecto

- Restricciones de marca
- Restricciones tecnológicas
- Plataformas previstas
- Condiciones de accesibilidad

### 3. Proponer paleta aproximada

Usar la sección de paleta de `templates/project/04-diseno/fundamentos/fundamentos.md`:
- Definir primario, secundario, acento
- Definir fondos, superficies, textos, bordes y foco
- Definir estados semánticos (éxito, advertencia, error)
- Registrar valor HEX, uso, justificación y origen
- Registrar combinaciones de contraste con estado de verificación
- Si se usó una herramienta para aproximar color, registrar cuál

### 4. Proponer tipografía

- Seleccionar familia principal y fallback
- Documentar procedencia o licencia (NO inventar)
- Definir pesos permitidos
- Definir escala y roles (display, heading, body, caption)
- Registrar justificación y vínculo con necesidades de las Personas
- Si se usó una herramienta para aproximar tipografía, registrar cuál

### 5. Definir accesibilidad

- Referenciar WCAG 2.2
- Registrar fecha de consulta
- Definir contraste mínimo, foco visible, tamaño mínimo de interacción y movimiento reducido
- Definir regla de no usar color como único indicador
- Vincular con condiciones de Personas

### 6. Definir espaciado, radios, sombras y elevación

- Valores base y roles
- Restricciones tecnológicas aplicables

### 7. Crear tokens

- Tokens primitivos: color, tipografía, espaciado, radio, sombra/elevación
- Tokens semánticos: acciones, estados, textos, superficies, foco
- Cada token debe indicar su fuente y uso

### 8. Comprobar conflictos

Buscar conflictos entre:
- Paleta y accesibilidad (contraste)
- Tipografía y accesibilidad (legibilidad)
- Tokens y restricciones tecnológicas
- Fundamentos y necesidades de las Personas

### 9. Registrar verificaciones pendientes

Documentar:
- Contrastes sin verificar
- Licencias sin verificar
- Disponibilidad de fuentes sin verificar
- Restricciones técnicas sin validar

### 10. Solicitar revisión

Cambiar estado a `pending_approval`:
- Diseñador UX: coherencia visual y semántica
- Investigador: coherencia con contexto del usuario
- PO: solo cuando existan restricciones de marca
- Equipo técnico: revisión de viabilidad cuando corresponda

### 11. Versionar resultados aprobados

- Si el artefacto está `approved`: no sobrescribir, crear nueva versión, registrar diferencias y marcar dependientes `review_required`.

## Salidas

- **Fundamentos visuales consolidados** en `04-diseno/fundamentos/{FUNDAMENTOS-NNN}.md`
- Actualizar `_traceability/vinculos.json` y `_traceability/matriz-trazabilidad.md`
- Insumo directo para `PANTALLAS-NNN`

## Plantillas utilizadas

- `templates/project/04-diseno/fundamentos/fundamentos.md`

## Criterios de aceptación

1. Cada color tiene valor, uso, justificación y origen.
2. Cada estilo tipográfico tiene justificación y procedencia verificada.
3. Las reglas de accesibilidad referencian WCAG 2.2 y las condiciones de Personas.
4. No se afirma conformidad sin comprobación.
5. Cada token tiene fuente identificada.
6. Los tokens semánticos referencian primitivos.
7. No se declaran contrastes sin cálculo.
8. No se inventan licencias.
9. El artefacto tiene frontmatter completo.
10. La aprobación humana está pendiente o registrada.
11. Los proyectos nuevos no crean `PAL`, `TYP`, `A11Y` o `DT` por separado.

## Trazabilidad

- **Origen:** Moodboard (`MOODBOARD-NNN`), Dirección visual (`DIRECCION-VISUAL-NNN`), Personas (`PERSONA-NNN`)
- **Destino:** Pantallas (`PANTALLAS-NNN`), Decisiones (`DECISION-DISENO-NNN`), Instrucciones (`INSTRUCCION-PROTO-NNN`)

## Aprobación

1. **Diseñador UX:** responsable principal.
2. **Investigador UX:** verifica coherencia con contexto del usuario.
3. **PO:** participa solamente cuando existan restricciones de marca.
4. **Revisión técnica:** comprueba viabilidad cuando exista equipo técnico.
5. La accesibilidad no requiere aprobación estética del PO.
6. Una ausencia de PO o equipo técnico no se completa con nombres inventados; registrar como pendiente o no aplicable.

## Protección de artefactos aprobados

```text
Si status = approved:
1. No sobrescribir.
2. Proponer una nueva versión.
3. Registrar el motivo del cambio.
4. Marcar dependencias afectadas como review_required.
5. Solicitar aprobación humana.
6. Aplicar solamente la versión aprobada.
```

## Limitaciones metodológicas (declaración honesta)

- Esta skill no realiza investigación con usuarios: solo formaliza decisiones de diseño derivadas de artefactos aprobados.
- Las afirmaciones de usabilidad o accesibilidad no verificadas deben quedar como pendientes, no como cumplimiento.
- La skill no sustituye la validación con usuarios ni la evaluación heurística.

## Restricciones

1. NO declarar contraste sin cálculo.
2. NO declarar conformidad sin evaluación.
3. NO inventar licencias ni procedencias.
4. NO definir tokens sin fuente.
5. NO sobrescribir aprobados.
6. NO usar un color como único indicador.
7. NO crear catálogos de Atomic Design ni artefactos `CINV`, `ACAT`, `ATOM`, `MOL`, `ORG`, `TMPL`, `PAGE`, `SCM`.
8. NO definir pantallas ni layout; eso corresponde a `screen-design`.
9. Requiere aprobación humana.
10. Los valores son `draft` hasta aprobación humana.

## Comportamiento cuando falta evidencia

1. **No inventar decisiones.** No generar paleta, tipografía o tokens sin fundamento en evidencia.
2. **Identificar la entrada faltante.** Documentar qué artefacto de análisis no está disponible o es insuficiente.
3. **Registrar pregunta abierta.** Agregar una entrada en "Preguntas pendientes".
4. **Mantener el artefacto en `draft`.** No cambiar a `pending_approval` hasta que la evidencia sea suficiente.
5. **Marcar la propuesta como inferida.** Usar `evidence_origin: inferred` e indicar qué evidencias respaldan la inferencia.
6. **Solicitar información o revisión humana.** Comunicar al PO o investigador la necesidad de más evidencia.

## Errores posibles

| Error | Causa | Solución |
|-------|-------|----------|
| Contraste sin verificar | Se declaró sin calcular | Calcular ratio de contraste |
| Licencia inventada | No se verificó procedencia | Verificar y documentar procedencia real |
| Token sin fuente | Se creó sin vincular al fundamento | Vincular con fuente identificada |
| Conformidad declarada | Se afirmó sin evaluación | Cambiar a `not_tested` |
| Separación heredada | Se crearon PAL/TYP/A11Y/DT por separado | Consolidar en `FUNDAMENTOS-NNN` |

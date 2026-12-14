# Figuras 4–14 — Fragmentos listos para capturar

> Copia literal de los fragmentos citados en el capítulo. Las líneas corresponden a la versión publicada en este repositorio el 2026-12-10. Si un archivo cambia, actualiza la línea y el hash en `anexos/manifiesto.json`.

---

## Figura 4 — Reglas del agente `@elicitador`

**Archivo publicado:** `anexos/ANEXO-I-agente-elicitador/AGENTE.md`
**Líneas:** 29–33

```markdown
- Usa el skill `context-elicitation` como template de preguntas
- No asumas información que no te hayan dado; pregunta
- Si el UX/UI no sabe algo, diseña las preguntas para que se las haga al PO
- Etiqueta como SUPUESTOS a usuarios, dolores y necesidades no investigados
- No presentes usuarios supuestos como Personas validadas
```

---

## Figura 5 — Reglas del agente `@investigador`

**Archivo publicado:** `anexos/ANEXO-III-agente-investigador/AGENTE.md`
**Líneas:** 38–44

```markdown
- **NO crea Personas directamente** — eso es responsabilidad del analista
- **NO crea insights ni necesidades aprobadas** — entrega evidencia y hallazgos al analista
- **NO ejecuta entrevistas** — las realiza el profesional UX
- **NO aprueba guías** — la aprobación es del profesional UX
- **NO afirma que ejecutó una entrevista**
- **NO inventa respuestas**
- **NO simula participantes como evidencia real**
```

---

## Figura 6 — Skill `affinity-diagram`

**Archivo publicado:** `anexos/ANEXO-VI-affinity-diagram/SKILL.md`
**Líneas:** 77–79

```markdown
- Cada grupo tiene una etiqueta clara y descriptiva
- Cada hallazgo está en exactamente un grupo
- Los grupos son consistentes entre sí
```

---

## Figura 7 — Skill `persona-profile`

**Archivo publicado:** `anexos/ANEXO-VII-persona-profile/SKILL.md`
**Líneas:** 144–146

```markdown
2. NO copiar participantes individuales (son arquetipos)
3. NO inventar datos no respaldados por evidencia
4. NO presentar como Personas validadas a usuarios supuestos
```

---

## Figura 8 — Skill `story-map`

**Archivo publicado:** `anexos/ANEXO-IX-story-map/SKILL.md`
**Líneas:** 118–119 y 151–153

```markdown
- Cada card tiene origen trazable (necesidad, oportunidad, restricción)
- El MVP cubre el recorrido mínimo
```

```markdown
4. Cada card tiene origen trazable
5. El MVP constituye un recorrido mínimo coherente
6. El MVP tiene aprobación de investigador y PO
```

---

## Figura 9 — Skill `figma-context`

**Archivo publicado:** `anexos/ANEXO-XI-figma-context/SKILL.md`
**Líneas:** 292–294

```markdown
4. NO inventar pantallas, datos ni comportamientos.
5. NO prometer integración automática con el repositorio.
6. NO confundir el prompt maestro con el diseño final ni presentarlo como una pantalla generada.
```

---

## Figura 10 — Mockup de baja fidelidad (Excalidraw)

**Estado:** pendiente de imagen.
**Dónde agregarla:** `anexos/ANEXO-XII-mockups-excalidraw/imagenes/`.
**Leyenda sugerida:** “Ejemplo de mockup de baja fidelidad realizado en Excalidraw”.

---

## Figura 11 — Skill `design-walkthrough`

**Archivo publicado:** `anexos/ANEXO-XIV-design-walkthrough/SKILL.md`
**Líneas:** 129, 174 y 277

```markdown
- Evidencia: `observed_in_figma`, `narrated`, `inferred` o `unverifiable`.
```

```markdown
- `match`: coincide con el diseño propuesto.
- `design_addition`: el diseño añadió algo no previsto.
- `design_missing`: el diseño no incluye algo propuesto.
- `divergence`: el diseño cambió algo de forma distinta.
- `unverifiable`: no se pudo confirmar en el recorrido.
```

```markdown
- **NO** inventa rutas, pantallas o transiciones.
```

---

## Figura 12 — Skill `navigation-map`

**Archivo publicado:** `anexos/ANEXO-XV-navigation-map/SKILL.md`
**Líneas:** 82–88 y 147

```markdown
Comprobar que existen y están aprobadas:

- Story Map y MVP.
- Personas y Journey Maps.
- Pantallas.

Si falta una entrada, no inventar rutas. Registrar la ausencia y mantener el mapa en `draft`.
```

```markdown
- El mapa queda en `draft` hasta aprobación.
```

---

## Figura 13 — Skill `usability-testing`

**Archivo publicado:** `anexos/ANEXO-XVII-usability-testing/SKILL.md`
**Líneas:** 95–102

```markdown
3. Redactar en lenguaje natural
4. **No indicar los pasos exactos**
5. **No mencionar etiquetas de interfaz** si eso revela la solución
6. **No convertir la tarea en una pregunta de opinión**
7. Definir criterios de éxito, éxito parcial, fallo y abandono
8. Relacionar con stories, pantallas (`PANTALLAS-NNN`), rutas (`MAPA-NAVEGACION-NNN`) y pantallas verificadas (`DICTADO-DISENO-NNN` en el flujo vigente; `ANALISIS-PROTO-NNN` en el legado)
9. No declarar éxito basándose únicamente en satisfacción
10. No afirmar que una ruta existe si `DICTADO-DISENO`, `ANALISIS-PROTO` o `MAPA-NAVEGACION` no la verificaron
```

---

## Figura 14 — Sesión de usabilidad

**Estado:** pendiente de imagen.
**Dónde agregarla:** `anexos/ANEXO-XIII-prototipo-figma/imagenes/` o la carpeta de evidencias de la sesión.
**Leyenda sugerida:** “Prueba de usabilidad realizada al usuario”.
**Cuidado:** anonimizar el rostro y cualquier dato personal antes de publicar.

---

## Figura 13 duplicada — Skill `test-transcript-analyzer`

> **Renumerar.** El texto usa “Figura 13” dos veces. Se recomienda que esta sea la **Figura 15**; la Figura 14 ya es la sesión de usabilidad.

**Archivo publicado:** `anexos/ANEXO-XVIII-test-transcript-analyzer/SKILL.md`
**Líneas:** 146–148

```markdown
2. NO inventar citas, tiempos, errores o resultados.
3. NO mezclar cita, observación e inferencia.
4. NO calcular métricas globales con datos insuficientes.
```

---

## Tabla de verificación

| Figura | Anexo | Archivo | Líneas | ¿Coincide con el texto? |
|---|---|---|---|---|
| 4 | I | `ANEXO-I-agente-elicitador/AGENTE.md` | 29–33 | Sí |
| 5 | III | `ANEXO-III-agente-investigador/AGENTE.md` | 38–44 | Sí |
| 6 | VI | `ANEXO-VI-affinity-diagram/SKILL.md` | 77–79 | Sí |
| 7 | VII | `ANEXO-VII-persona-profile/SKILL.md` | 144–146 | Sí |
| 8 | IX | `ANEXO-IX-story-map/SKILL.md` | 118–119, 151–153 | Sí |
| 9 | XI | `ANEXO-XI-figma-context/SKILL.md` | 292–294 | Sí |
| 10 | XII | `ANEXO-XII-mockups-excalidraw/` | — | Pendiente de imagen |
| 11 | XIV | `ANEXO-XIV-design-walkthrough/SKILL.md` | 129, 174, 277 | Sí |
| 12 | XV | `ANEXO-XV-navigation-map/SKILL.md` | 82–88, 147 | Sí |
| 13 | XVII | `ANEXO-XVII-usability-testing/SKILL.md` | 95–102 | Sí |
| 14 | XIII | `ANEXO-XIII-prototipo-figma/` | — | Pendiente de imagen |
| 13 duplicada | XVIII | `ANEXO-XVIII-test-transcript-analyzer/SKILL.md` | 146–148 | Renumerar como 15 |

> Las líneas pueden desplazarse si se edita el archivo. La copia publicada en el anexo es la referencia estable; el hash está en `anexos/manifiesto.json`.

---
name: forms-exporter
description: Convierte encuestas en formato Markdown a estructura lista para Google Forms. Skill opcional de investigación; no forma parte del flujo mínimo. Úsalo después de diseñar un cuestionario para exportarlo a Forms-ready.
metadata:
  framework_stage: research
  human_centered_activity: understand_and_specify_context_of_use
  optional: true
---

# Forms Exporter

Convierte cualquier encuesta en Markdown a formato estructurado para copiar-pegar en Google Forms.

## Formato de entrada

El skill acepta encuestas en Markdown con preguntas en estos formatos:

| Tipo Markdown | Se convierte a |
|---------------|----------------|
| `- ( ) Opción` | Opción múltiple |
| `- [ ] Opción` | Casillas de verificación |
| `| tabla \| con \| ○ \|` | Cuadrícula de opción múltiple |
| `_______` o `(texto libre)` | Párrafo |
| `- ( ) 1 - Bajo` con escala | Escala lineal (1-5) |

## Formato de salida

```
[P{n}: Título de la pregunta]
Tipo: {opción múltiple / casillas / párrafo / cuadrícula / escala lineal}
Obligatoria: {Sí / No}
Descripción: {texto opcional}
Opciones:
○ Opción 1
○ Opción 2
```

## Reglas de conversión

1. Bloques `## Título` → **Secciones** en Forms
2. `**Pregunta**` + `- ( )` → **Opción múltiple** (una respuesta)
3. `**Pregunta**` + `- [ ]` → **Casillas de verificación** (varias respuestas)
4. `**Pregunta**` + `_______` → **Párrafo** (texto libre)
5. `| tabla |` con escalas → **Cuadrícula de opción múltiple** (filas = ítems, columnas = escala)
6. `- ( ) 1 - X` hasta `5 - Y` → **Escala lineal** (1-5)

## Post-procesamiento

- Guarda el resultado como `{nombre}-forms-ready.md` junto al cuestionario original
- El archivo resultante está listo para copiar-pegar en Google Forms

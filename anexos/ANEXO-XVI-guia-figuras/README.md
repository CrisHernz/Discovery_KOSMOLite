# Anexo XVI — Guía de figuras y capturas

| Campo | Valor |
|---|---|
| Tipo | Guía de producción |
| Uso | Construir las figuras 4–14 del capítulo |
| Fuente | Copias de los anexos I–XIII |

## Para qué sirve

El documento usa fragmentos de agentes y skills como figuras (reglas del `@elicitador`, del `@investigador`, de `affinity-diagram`, etc.). Esta guía identifica el archivo exacto, las líneas y el fragmento que debe capturarse, para que cada figura sea trazable y no se reconstruya de memoria.

## Mapa de figuras

| Figura | Leyenda del documento | Archivo publicado | Líneas | Estado |
|---|---|---|---|---|
| 4 | Fragmento de reglas del agente `@elicitador` | `anexos/ANEXO-XIII-catalogo-configuracion/agentes/elicitador.md` | 29–33 | Listo para capturar |
| 5 | Fragmento de reglas del agente `@investigador` | `anexos/ANEXO-XIII-catalogo-configuracion/agentes/investigador.md` | 38–44 | Listo para capturar |
| 6 | Fragmento de la skill `affinity-diagram` | `anexos/ANEXO-II-affinity-diagram/SKILL.md` | 77–79 | Listo para capturar |
| 7 | Fragmento de la skill `persona-profile` | `anexos/ANEXO-III-persona-profile/SKILL.md` | 144–146 | Listo para capturar |
| 8 | Fragmento de la skill `story-map` | `anexos/ANEXO-IV-story-map/SKILL.md` | 118–119 y 151–153 | Listo para capturar |
| 9 | Fragmento de la skill `figma-context` | `anexos/ANEXO-V-figma-context/SKILL.md` | 292–294 | Listo para capturar |
| 10 | Ejemplo de mockup en Excalidraw | `anexos/ANEXO-VI-mockups-excalidraw/` | — | **Pendiente de imagen** |
| 11 | Fragmento de la skill `design-walkthrough` | `anexos/ANEXO-VIII-design-walkthrough/SKILL.md` | 129, 174 y 277 | Listo para capturar |
| 12 | Fragmento de la skill `navigation-map` | `anexos/ANEXO-IX-navigation-map/SKILL.md` | 82–88 y 147 | Listo para capturar |
| 13 | Fragmento de la skill `usability-testing` | `anexos/ANEXO-X-usability-testing/SKILL.md` | 95–102 | Listo para capturar |
| 13 (duplicada) | Fragmento de la skill `test-transcript-analyzer` | `anexos/ANEXO-XI-test-transcript-analyzer/SKILL.md` | 146–148 | **Renumerar** |
| 14 | Prueba de usabilidad realizada al usuario | `anexos/ANEXO-VII-prototipo-figma/` | — | **Pendiente de imagen** |

> **Incidencia de numeración:** el texto pegado tiene dos “Figura 13”: una para `usability-testing` y otra para `test-transcript-analyzer`. Se recomienda renumerar la segunda como **Figura 14** y la fotografía de la sesión como **Figura 15**, o usar 13a/13b. Si se renumeran, actualizar las referencias en el cuerpo.

## Cómo capturar

1. Abre el archivo publicado en el anexo correspondiente, no el archivo de `.opencode/`, para que la ruta de la figura coincida con la del repositorio.
2. Activa los números de línea en el editor.
3. Captura solo el bloque indicado, con una línea de contexto arriba y otra abajo.
4. Incluye el nombre del archivo en la captura o en la leyenda.
5. Usa un ancho mínimo de 1600 px y evita el zoom que corte líneas.
6. Anonimiza cualquier dato personal que aparezca.

## Formato de leyenda sugerido

```text
Figura 4. Fragmento de reglas del agente @elicitador.
Fuente: anexos/ANEXO-XIII-catalogo-configuracion/agentes/elicitador.md, líneas 29–33.
```

## Figuras que dependen de imágenes externas

| Figura | Qué falta | Dónde agregarla |
|---|---|---|
| 10 | Exportación PNG/SVG del mockup de Excalidraw | `anexos/ANEXO-VI-mockups-excalidraw/imagenes/` |
| 14/15 | Fotografía o captura de la sesión de usabilidad | `anexos/ANEXO-VII-prototipo-figma/imagenes/` o carpeta de evidencias de la sesión |

No se deben inventar estas imágenes ni presentar el prototipo legacy como si fuera el diseño en Figma Design.

## Figuras y tablas del capítulo 2.2

La propuesta `docs/tesis-2.2-dcu-apoyado-ia-generativa.md` (en el workspace de Empatiaq, no publicada en este repositorio) contiene el mapa completo de figuras y tablas 2.2.1–2.2.16. Esta guía solo cubre las figuras 4–14 del capítulo de ejecución.

## Integridad

Los fragmentos completos están en [`FIGURAS.md`](FIGURAS.md), listos para copiar o capturar. Los archivos citados son copias literales; sus hashes están en `anexos/manifiesto.json`.

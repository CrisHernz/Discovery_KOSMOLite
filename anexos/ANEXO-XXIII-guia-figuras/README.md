# Anexo XXIII — Guía de figuras y capturas

| Campo | Valor |
|---|---|
| Tipo | Guía de producción |
| Uso | Construir las figuras 4–14 del capítulo |
| Fuente | Copias de los anexos I–XIX |
| Estado | 10 figuras listas para capturar + 2 pendientes de imagen |

## Para qué sirve

El documento usa fragmentos de agentes y skills como figuras (reglas del `@elicitador`, del `@investigador`, de `affinity-diagram`, etc.). Esta guía identifica el archivo exacto, las líneas y el fragmento que debe capturarse, para que cada figura sea trazable y no se reconstruya de memoria.

## Mapa de figuras

| Figura | Leyenda del documento | Archivo publicado | Líneas | Estado |
|---|---|---|---|---|
| 4 | Fragmento de reglas del agente `@elicitador` | `anexos/ANEXO-I-agente-elicitador/AGENTE.md` | 29–33 | Listo para capturar |
| 5 | Fragmento de reglas del agente `@investigador` | `anexos/ANEXO-III-agente-investigador/AGENTE.md` | 38–44 | Listo para capturar |
| 6 | Fragmento de la skill `affinity-diagram` | `anexos/ANEXO-VI-affinity-diagram/SKILL.md` | 77–79 | Listo para capturar |
| 7 | Fragmento de la skill `persona-profile` | `anexos/ANEXO-VII-persona-profile/SKILL.md` | 144–146 | Listo para capturar |
| 8 | Fragmento de la skill `story-map` | `anexos/ANEXO-IX-story-map/SKILL.md` | 118–119 y 151–153 | Listo para capturar |
| 9 | Fragmento de la skill `figma-context` | `anexos/ANEXO-XI-figma-context/SKILL.md` | 292–294 | Listo para capturar |
| 10 | Ejemplo de mockup en Excalidraw | `anexos/ANEXO-XII-mockups-excalidraw/` | — | **Pendiente de imagen** |
| 11 | Fragmento de la skill `design-walkthrough` | `anexos/ANEXO-XIV-design-walkthrough/SKILL.md` | 129, 174 y 277 | Listo para capturar |
| 12 | Fragmento de la skill `navigation-map` | `anexos/ANEXO-XV-navigation-map/SKILL.md` | 82–88 y 147 | Listo para capturar |
| 13 | Fragmento de la skill `usability-testing` | `anexos/ANEXO-XVII-usability-testing/SKILL.md` | 95–102 | Listo para capturar |
| 14 | Prueba de usabilidad realizada al usuario | `anexos/ANEXO-XIII-prototipo-figma/` | — | **Pendiente de imagen** |
| 13 (duplicada) | Fragmento de la skill `test-transcript-analyzer` | `anexos/ANEXO-XVIII-test-transcript-analyzer/SKILL.md` | 146–148 | **Renumerar como 15** |

> **Incidencia de numeración:** el texto pegado tiene dos “Figura 13”: una para `usability-testing` y otra para `test-transcript-analyzer`. Se recomienda renumerar la segunda como **Figura 15**; la Figura 14 ya es la sesión de usabilidad. Si se renumeran, actualizar las referencias en el cuerpo.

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
Fuente: anexos/ANEXO-I-agente-elicitador/AGENTE.md, líneas 29–33.
```

## Figuras que dependen de imágenes externas

| Figura | Qué falta | Dónde agregarla |
|---|---|---|
| 10 | Exportación PNG/SVG del mockup de Excalidraw | `anexos/ANEXO-XII-mockups-excalidraw/imagenes/` |
| 14 | Fotografía o captura de la sesión de usabilidad | `anexos/ANEXO-XIII-prototipo-figma/imagenes/` o carpeta de evidencias de la sesión |

No se deben inventar estas imágenes ni presentar el prototipo legacy como si fuera el diseño en Figma Design.

## Figuras y tablas del capítulo 2.2

La propuesta `docs/tesis-2.2-dcu-apoyado-ia-generativa.md` (en el workspace de Empatiaq, no publicada en este repositorio) contiene el mapa completo de figuras y tablas 2.2.1–2.2.16. Esta guía solo cubre las figuras 4–14 del capítulo de ejecución.

## Integridad

Los fragmentos completos están en [`FIGURAS.md`](FIGURAS.md), listos para copiar o capturar. Los archivos citados son copias literales; sus hashes están en `anexos/manifiesto.json`.

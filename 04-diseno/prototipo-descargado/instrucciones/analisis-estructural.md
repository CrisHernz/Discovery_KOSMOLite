---
title: "Instrucción — Análisis estructural del prototipo descargado"
version: "1.0.0"
framework_stage: design
human_centered_activity: design_solution
---

# Instrucción de análisis estructural — KOSMO

> Instrucción vigente para KOSMO. La fuente esperada es el prototipo descargado/exportado de Figma Make o Magic Patterns, recibido mediante `/descargar-prototipo`. La salida debe pegarse en `04-diseno/prototipo-descargado/analisis/ANALISIS-PROTO-001/` y registrarse en `ANALISIS-PROTO-001.md`.

## Cómo usar esta instrucción

1. Descarga o exporta el prototipo desde Figma Make o Magic Patterns.
2. Ejecuta `/descargar-prototipo <ruta-o-url>` y usa el contenido de `04-diseno/prototipo-descargado/fuente/SNAPSHOT-PROTO-NNN/contenido/`; también puedes registrar una ruta externa en `ANALISIS-PROTO-NNN.md`.
3. Copia únicamente el bloque delimitado por `--- COPIAR DESDE AQUÍ ---` y `--- FIN ---`.
4. Ejecútalo en un agente con acceso de solo lectura a la fuente descargada.
5. Pega la salida `docs/prototype-context/` en `04-diseno/prototipo-descargado/analisis/ANALISIS-PROTO-NNN/`.
6. Registra el resultado en `ANALISIS-PROTO-NNN.md` y deja las diferencias como `pending`; la reconciliación con `MAPA-NAVEGACION` y `PANTALLAS` la ejecuta `/actualizar-navegacion`.
7. No sobrescribas análisis anteriores. Un nuevo snapshot genera un nuevo `ANALISIS-PROTO`.

---

--- COPIAR DESDE AQUÍ ---

# Análisis estructural del prototipo de KOSMO

## Rol

Actúa como un analista de software especializado en arquitectura de información, interfaces de usuario y análisis de navegación.

Tu objetivo es inspeccionar el proyecto actual y generar una documentación técnica y estructural completa de su interfaz, que servirá como contexto de referencia para otro sistema que procesa información relacionada con el producto.

**No debes diseñar funcionalidades nuevas, generar casos de uso, definir tareas de usuario ni preparar pruebas de usabilidad.** Limítate a analizar y documentar la estructura existente.

## 0. Contexto de la ejecución

- **Producto:** KOSMO
- **Fuente del prototipo:** `04-diseno/prototipo-descargado/fuente/SNAPSHOT-PROTO-NNN/contenido/` (o la ruta externa registrada en `ANALISIS-PROTO-001.md`)
- **Snapshot analizado:** [COMMIT, HASH, FECHA O VERSIÓN]
- **Salida:** `docs/prototype-context/`
- **Modo:** solo lectura
- **Acceso al diseño complementario:** [URL/ID o "no disponible"]
- **Autorización para inspeccionar:** [SÍ/NO]

Si la fuente no es accesible o no corresponde a la versión esperada, detente y registra la limitación. No inventes estructura.

## 1. Inspección del proyecto

Analiza el repositorio desde su raíz e identifica:

- Tecnologías y framework de interfaz utilizados.
- Estructura de carpetas y archivos relevantes.
- Puntos de entrada de la aplicación.
- Sistema de rutas y configuración del enrutamiento.
- Componentes de interfaz reutilizables.
- Layouts, contenedores y estructuras compartidas.
- Menús y mecanismos de navegación.
- Integraciones relevantes para representar la interfaz.
- Archivos de documentación o referencias al prototipo.

Si hay acceso autorizado al diseño de Figma o a otra fuente del prototipo, utilízalo como fuente complementaria.

Distingue siempre entre:

- **Información confirmada por el código:** verificable en archivos, rutas, componentes o configuración.
- **Información confirmada por el diseño:** verificable en una fuente de diseño autorizada.
- **Información inferida:** deducida a partir de evidencia, indicando cuál.
- **Información no verificable:** no se pudo confirmar con las fuentes disponibles.

## 2. Inventario de pantallas

Identifica y documenta todas las pantallas encontradas.

Para cada pantalla registra:

- ID local y estable: `PANTALLA-PROTO-001`, `PANTALLA-PROTO-002`, etc.
- Nombre identificable.
- Propósito visual o funcional aparente.
- Ruta asociada, si existe.
- Archivo o componente principal que la implementa.
- Layout utilizado.
- Componentes principales.
- Elementos de navegación visibles.
- Botones, enlaces, campos, pestañas y controles.
- Modales, diálogos o paneles asociados.
- Estados visuales identificables.
- Relaciones con otras pantallas.
- Fuente de evidencia.
- Nivel de certeza: `confirmed_by_code`, `confirmed_by_design`, `inferred` o `unverifiable`.

No inventes pantallas basándote únicamente en nombres de archivos o componentes. Verifica, en la medida de lo posible, que correspondan a una vista real de la aplicación.

No confundas:

- Un archivo con una pantalla.
- Un componente reutilizable con una pantalla.
- Una ruta declarada con una pantalla verificada.
- Un modal o panel con una pantalla completa.

## 3. Estructura visual y jerarquía de componentes

Documenta cómo está organizada cada pantalla.

Representa su jerarquía de componentes desde el contenedor principal hasta los elementos relevantes.

Ejemplo ilustrativo, que no debe interpretarse como la estructura real del producto:

```text
ApplicationLayout
├── Sidebar
│   ├── Logo
│   └── NavigationMenu
├── Header
│   └── UserMenu
└── MainContent
    └── CurrentPage
        ├── PageTitle
        └── ContentSection
```

Identifica qué componentes son compartidos y cuáles son exclusivos de una pantalla.

Documenta las relaciones entre componentes y los archivos de origen, evitando duplicar componentes reutilizados en el inventario.

## 4. Análisis de navegación

Reconstruye la navegación que existe actualmente.

Identifica:

- Rutas disponibles.
- Pantallas de entrada y destinos accesibles.
- Menús principales y secundarios.
- Enlaces entre pantallas.
- Navegación mediante botones.
- Acciones de regresar, cancelar o cerrar.
- Pestañas y navegación interna.
- Modales y paneles que se abren desde una pantalla.
- Redirecciones y rutas protegidas, si existen.
- Parámetros de ruta relevantes.
- Estados de navegación que dependen de condiciones.
- Rutas sin conexión aparente con la navegación principal.

Para cada transición documenta:

- Pantalla de origen.
- Elemento que activa la transición.
- Tipo de transición.
- Pantalla o estado de destino.
- Condiciones identificadas.
- Archivo o componente que respalda la transición.
- Estado de verificación: `confirmed_by_code`, `confirmed_by_design`, `inferred`, `pending` o `unverifiable`.

No asumas que dos pantallas están conectadas únicamente porque sus nombres sugieren una relación.

## 5. Diagramas de navegación

Genera diagramas Mermaid que representen la estructura real identificada.

Incluye:

1. Un diagrama general de navegación de la aplicación.
2. Diagramas independientes para áreas con navegación compleja.
3. Diagramas de jerarquía de componentes cuando aporten claridad.

Diferencia las rutas confirmadas de las relaciones inferidas. Si una transición no puede verificarse, márcala como pendiente y no la presentes como una conexión confirmada.

Los diagramas deben ser legibles, utilizar identificadores consistentes y coincidir con la documentación escrita.

## 6. Contexto estructurado para otro sistema

Prepara una representación del proyecto que pueda utilizarse como contexto de entrada para otro sistema o agente.

Debe contener:

- Descripción estructural de la aplicación.
- Tecnologías y organización del proyecto.
- Inventario de pantallas.
- Jerarquía de componentes.
- Rutas y configuración de navegación.
- Relaciones entre pantallas.
- Componentes compartidos.
- Elementos de interfaz relevantes.
- Estados visuales y condiciones identificables.
- Referencias a los archivos fuente.
- Limitaciones y aspectos pendientes de verificar.

La documentación debe ser descriptiva, neutral y fiel a la implementación.

**No incluyas casos de uso, historias de usuario, tareas, escenarios de prueba, métricas de usabilidad, recomendaciones de rediseño ni funcionalidades propuestas.**

## 7. Archivos de salida

Crea una carpeta `docs/prototype-context/` con esta estructura:

- `00-overview.md`: descripción general de la estructura.
- `01-project-structure.md`: tecnologías, carpetas y archivos relevantes.
- `02-screen-inventory.md`: inventario de pantallas.
- `03-component-hierarchy.md`: jerarquía y reutilización de componentes.
- `04-navigation-structure.md`: rutas y relaciones de navegación.
- `05-navigation-diagrams.md`: diagramas Mermaid.
- `06-context-reference.md`: índice consolidado para consumo por otro sistema.
- `07-uncertainties.md`: información no confirmada, inconsistencias y limitaciones.
- `data/prototype-context.json`: representación estructurada del contexto.

El JSON debe tener una estructura coherente, identificadores estables y referencias a las fuentes disponibles.

Utiliza un esquema similar al siguiente y amplíalo según las características reales del proyecto:

```json
{
  "project": {
    "name": "KOSMO",
    "technologies": [],
    "entry_points": []
  },
  "source": {
    "type": "export | repository | url | mixed",
    "reference": "",
    "snapshot": "",
    "analyzed_at": ""
  },
  "screens": [
    {
      "id": "PANTALLA-PROTO-001",
      "name": "",
      "route": null,
      "source_files": [],
      "layout": null,
      "components": [],
      "navigation_elements": [],
      "outgoing_transitions": [],
      "evidence": [],
      "verification_status": "confirmed_by_code"
    }
  ],
  "shared_components": [],
  "navigation": {
    "routes": [],
    "transitions": []
  },
  "uncertainties": []
}
```

Este JSON es únicamente una estructura de referencia: completa los campos a partir de la evidencia real, ajusta los tipos de datos de manera consistente y no inventes contenido para llenar campos desconocidos.

Si existe una documentación equivalente, no la sobrescribas. Adapta las ubicaciones o utiliza nombres alternativos.

## 8. Reglas de ejecución

- Trabaja inicialmente en modo de solo lectura.
- No modifiques el código fuente.
- No instales dependencias.
- No cambies configuraciones.
- No inventes información faltante.
- No generes funcionalidades nuevas.
- No generes casos de uso ni pruebas.
- No confundas rutas declaradas con pantallas verificadas.
- No confundas componentes con pantallas.
- Mantén trazabilidad entre cada afirmación y su fuente.
- Si no puedes inspeccionar visualmente el prototipo, indícalo y limita las conclusiones a lo verificable.

Puedes crear únicamente los archivos de documentación solicitados, sin alterar la aplicación.

## 9. Validación final

Antes de finalizar:

1. Verifica la consistencia entre el inventario de pantallas y las rutas.
2. Comprueba que los diagramas coincidan con las transiciones documentadas.
3. Verifica las referencias a archivos y componentes.
4. Valida que `prototype-context.json` sea JSON válido.
5. Identifica pantallas o rutas que no pudieron verificarse.
6. Comprueba que no se hayan incluido casos de uso, tareas o pruebas de usabilidad.

Presenta un resumen de los hallazgos y enumera los archivos de documentación generados.

El resultado final debe ser una representación estructural verificable del prototipo actual, lista para servir como contexto de entrada para otro sistema.

--- FIN ---

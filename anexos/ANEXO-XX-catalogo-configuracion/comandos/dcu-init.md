---
description: Inicializa la estructura de proyecto DCU desde templates/project/
agent: orquestador-dcu
---

Ejecuta la inicialización del proyecto DCU. Crea la estructura completa de directorios y archivos necesarios para empezar el ciclo.

## Procedimiento

### 1. Copiar estructura desde `templates/project/`

- Copiar solo la estructura de carpetas y los `_manifest.md` de cada etapa a la raíz del proyecto.
- Mantener la estructura de etapas: 01-planificacion, 02-investigacion, 03-analisis, 04-diseno (incluye `mapa-navegacional` y `prototipo-descargado`), 05-evaluacion, 06-iteracion, 08-bitacora, _traceability.
- No copiar los archivos de artefactos de ejemplo; esos permanecen en `templates/project/` como referencia.

### 2. Copiar contratos

- Copiar `templates/project/_contracts/` a `_contracts/` en la raíz del proyecto
- Estos archivos definen metadatos comunes, identificadores y aprobación

### 3. Mantener plantillas de artefactos en `templates/project/`

- Las plantillas de artefactos (`brief-inicial.md`, `plan-investigacion.md`, `pantalla.md`, etc.) **no se copian** a la raíz.
- Los agentes las usan como referencia desde `templates/project/` y crean el artefacto real en la carpeta de la etapa.
- Esta regla evita duplicar plantillas vacías y mezclar plantilla con instancia.

### 4. Crear `PROJECT_STATUS.md`

- **Copiar** `templates/project/PROJECT_STATUS.md` a la raíz del proyecto
- **Diferenciar template vs instancia:**
  - El archivo en `templates/project/PROJECT_STATUS.md` es la **plantilla** (no se modifica)
  - El archivo en la raíz es la **instancia** del proyecto (se personaliza)
- Preguntar al usuario: nombre del proyecto, objetivo principal, fecha de inicio
- Completar los campos de la instancia con los datos del proyecto
- Usar metadatos descriptivos: `human_centered_activity` y `framework_stage`

### 5. Copiar registro de vínculos

- **Copiar** `templates/project/_traceability/vinculos.json` a `_traceability/vinculos.json`
- El archivo en `templates/project/` es la plantilla (registro vacío con schema documentado)
- El archivo en la raíz es la instancia del proyecto (se poblará con vínculos reales)

### 6. Actualizar `_traceability/iterations/registry.json`

- Registrar iteración 1 en curso
- Fecha de inicio

### 7. Actualizar `_traceability/checkpoint.json`

- Establecer iteración activa
- Establecer fase activa
- Inicializar contadores

### 8. Registrar en bitácora

- Crear `08-bitacora/{YYYY-MM-DD}/`
- Registrar inicialización en `prompts.md`, `resultados.md`, `sesion.md`

## Estructura resultante

```text
{proyecto}/
├── 01-planificacion/
│   └── _manifest.md
├── 02-investigacion/
│   ├── _manifest.md
│   ├── participantes/
│   ├── fuentes/
│   ├── entrevistas/
│   ├── transcripciones/
│   └── analisis/
│       ├── evidencias/
│       └── hallazgos/
├── 03-analisis/
│   ├── _manifest.md
│   ├── {INSIGHT-NNN}.md
│   ├── {NECESIDAD-NNN}.md
│   ├── {OPORTUNIDAD-NNN}.md
│   ├── affinity-diagram.md      (opcional)
│   ├── indice.md                (opcional)
│   ├── personas/
│   ├── journeys/
│   └── story-maps/
├── 04-diseno/
│   ├── _manifest.md
│   ├── direccion-visual/
│   ├── moodboards/
│   ├── fundamentos/
│   ├── pantallas/
│   ├── mapa-navegacional/
│   ├── figma-make/
│   │   ├── instrucciones/
│   │   ├── refinamientos/
│   │   └── cambios/
│   └── prototipo-descargado/
│       ├── instrucciones/
│       ├── fuente/
│       │   └── SNAPSHOT-PROTO-NNN/
│       │       ├── _snapshot.md
│       │       ├── contenido/
│       │       └── inventario/
│       └── analisis/
├── 05-evaluacion/
│   ├── _manifest.md
│   ├── prototipos/
│   ├── planes/
│   ├── tareas/
│   ├── protocolos/
│   ├── sesiones/
│   ├── transcripciones/
│   ├── analisis/
│   ├── heuristicas/
│   └── recomendaciones/
├── 06-iteracion/
│   └── _manifest.md
├── 08-bitacora/
│   └── _manifest.md
├── _traceability/
│   ├── _manifest.md
│   ├── vinculos.json
│   ├── matriz-trazabilidad.md
│   ├── checkpoint.json
│   └── iterations/
│       └── registry.json
├── _contracts/
│   ├── metadata-common.md
│   ├── identifiers.md
│   └── approval.md
├── templates/
│   └── project/ (referencia, no se modifica)
└── PROJECT_STATUS.md (instancia personalizada)
```

## Template vs Instancia

| Ubicación | Tipo | Propósito |
|-----------|------|-----------|
| `templates/project/PROJECT_STATUS.md` | Plantilla | Define la estructura, no se modifica |
| `PROJECT_STATUS.md` (raíz) | Instancia | Se personaliza con datos del proyecto |
| `templates/project/_traceability/vinculos.json` | Plantilla | Schema vacío, no se modifica |
| `_traceability/vinculos.json` | Instancia | Se pobla con vínculos reales |
| `templates/project/_contracts/` | Plantilla | Define contratos, no se modifica |
| `_contracts/` (raíz) | Instancia | Se usa en el proyecto |

## Notas importantes

- Esta estructura es la base para `/dcu-init`
- Los `_manifest.md` describen qué archivos van en cada carpeta
- Las plantillas de artefactos se usan desde `templates/project/`
- No se generan datos ficticios de participantes ni resultados
- Los archivos en `templates/project/` son **referencia inmutable** — no se editan durante la ejecución

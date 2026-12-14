---
description: Registra un cambio en la bitácora del proyecto
agent: orquestador-dcu
---

Registra un cambio significativo en la bitácora del proyecto.

## Formato de bitácora

La bitácora se organiza por fecha en `08-bitacora/{YYYY-MM-DD}/` con 3 archivos:

### `prompts.md`
- Prompt exacto del usuario que originó el cambio
- Agregar cada nuevo prompt al inicio (más reciente arriba)

### `resultados.md`
- Archivos afectados (creados, modificados, eliminados)
- Enfoque y justificación del cambio
- Fase ISO afectada
- Vínculos a artefactos creados/modificados
- Agregar cada nuevo lote como sección numerada

### `sesion.md`
- Agentes participantes
- Preguntas clave
- Decisiones intermedias
- Próximo paso
- Actualizar con resumen conversacional de la sesión actual

## Procedimiento

1. **Crear carpeta si no existe**
   - Usar fecha del sistema: `08-bitacora/{YYYY-MM-DD}/`

2. **Registrar en `prompts.md`**
   - Agregar prompt del usuario al inicio del archivo

3. **Registrar en `resultados.md`**
   - Agregar sección numerada con:
     - Archivos afectados
     - Enfoque y justificación
     - Fase ISO afectada
     - Vínculos

4. **Actualizar `sesion.md`**
   - Actualizar con resumen de la sesión actual
   - Incluir agentes participantes, decisiones, próximo paso

## Reglas

- No registrar cambios triviales (1 archivo, corrección menor)
- Usar siempre 3 archivos separados
- `prompts.md`: agregar al inicio (más reciente arriba)
- `resultados.md`: agregar como sección numerada
- `sesion.md`: actualizar con resumen actual

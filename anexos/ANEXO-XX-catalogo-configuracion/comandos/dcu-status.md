---
description: Actualiza PROJECT_STATUS.md y checkpoint.json con el estado actual
agent: orquestador-dcu
---

Actualiza PROJECT_STATUS.md y _traceability/checkpoint.json con el estado real del proyecto.

## Procedimiento

1. **Revisar cada fase**
   - `01-planificacion/`: verificar brief inicial
   - `02-investigacion/`: verificar plan, participantes, entrevistas
   - `03-analisis/`: verificar insights, necesidades, oportunidades, personas, journeys y story maps
   - `04-diseno/`: verificar fundamentos, pantallas, mapa navegacional, instrucciones de prototipado, snapshot `SNAPSHOT-PROTO` y análisis estructural del prototipo descargado
   - `05-evaluacion/`: verificar prototipo, plan, tareas, protocolo, sesiones, transcripciones, análisis, heurísticas y recomendaciones; comprobar que `ANALISIS-PROTO` y `MAPA-NAVEGACION` estén en `approved`
   - `06-iteracion/`: verificar iteraciones abiertas y decisiones
   - `08-bitacora/`: verificar registros

2. **Revisar trazabilidad**
   - Leer `_traceability/vinculos.json`
   - Verificar vínculos activos
   - Identificar pendientes de aprobación

3. **Actualizar `PROJECT_STATUS.md`**
   - Iteración activa
   - Fase ISO activa (usar metadatos descriptivos)
   - Último cambio
   - Próximo paso
   - Historial de iteraciones
   - Fases completadas
   - Checkpoint rápido

4. **Actualizar `_traceability/checkpoint.json`**
   - Última sincronización
   - Iteración activa
   - Artefactos modificados recientemente
   - Contadores (insights, features, personas)
   - Pendientes de propagación

## Metadatos descriptivos

Usar en lugar de "ISO fase N":
```yaml
human_centered_activity: understand_and_specify_context_of_use
framework_stage: research
```

## Reglas

- No presentarse como sincronizador determinista
- Mostrar estados documentados, no ejecutados
- Registrar fecha de última sincronización
- Identificar pendientes reales

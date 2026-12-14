---
description: Inicia una nueva iteración del ciclo DCU
agent: orquestador-dcu
---

Inicia una nueva iteración del ciclo DCU para este proyecto.

## Procedimiento

1. **Revisar estado actual**
   - Leer `PROJECT_STATUS.md` para contexto inmediato
   - Leer `_traceability/checkpoint.json` para cambios recientes
   - Leer `_traceability/iterations/registry.json` para evolución histórica

2. **Identificar fase activa**
   - Determinar qué fase necesita trabajo según el estado actual
   - Verificar precondiciones de la fase
   - Si existe un prototipo sin snapshot `SNAPSHOT-PROTO`, proponer `/descargar-prototipo`
   - Si existe `PROTOTIPO` sin `ANALISIS-PROTO`, proponer `/analizar-prototipo`
   - Si existe `ANALISIS-PROTO` sin reconciliación y está en `approved`, proponer `/actualizar-navegacion`
   - Si no existe `MAPA-NAVEGACION`, proponer crearlo desde `ANALISIS-PROTO` en modo prototipo-primero
   - Si `ANALISIS-PROTO` o `MAPA-NAVEGACION` no están en `approved`, no proponer evaluación ni sesión: proponer primero la aprobación pendiente
   - Si existe una sesión con transcripción sin analizar, proponer `test-transcript-analyzer` y la derivación de requisitos

3. **Coordinar con agentes especializados**
   - Delegar tareas según la fase activa:
     - `01-planificacion`: `@elicitador`, `@planificador`
     - `02-investigacion`: `@investigador`
     - `03-analisis`: `@analista`
     - `04-diseno`: `@diseniador`
     - `05-evaluacion`: `@evaluador`
     - `06-iteracion`: `@evaluador`, `@orquestador-dcu`

4. **Verificar precondiciones**
   - Artefactos aprobados que son prerequisito
   - Estados de aprobación pendientes
   - Dependencias entre artefactos

5. **Solicitar aprobaciones pendientes**
   - Identificar artefactos en `pending_approval`
   - Notificar al revisor correspondiente

6. **Registrar progreso**
   - Actualizar `PROJECT_STATUS.md`
   - Actualizar `_traceability/checkpoint.json`
   - Registrar en bitácora si hay cambios significativos

## Reglas

- No saltar fases sin aprobación de la anterior
- Verificar precondiciones documentales
- Solicitar aprobación antes de avanzar
- Registrar decisiones en bitácora
- No presentarse como sincronizador determinista

## Cadena de trabajo

```text
Brief → Plan → Investigación → Evidencias → Hallazgos → Insights
→ Necesidades → Personas → Journey Maps → Oportunidades
→ Story Maps → MVP → Dirección visual → Moodboard → FUNDAMENTOS → PANTALLAS → MAPA-NAVEGACION (propuesto) → INSTRUCCION-PROTO
→ PROTOTIPO → SNAPSHOT-PROTO (snapshot + inventario) → ANALISIS-PROTO → MAPA-NAVEGACION (verificado o creado)
→ PLAN-PRUEBA/TAREA-PRUEBA/PROTOCOLO → SESION-PRUEBA → EVAL-HEURISTICA → RECOMENDACION → ITERACION
```

## Notas

- Este comando coordina, no ejecuta automáticamente
- La aprobación humana es prerequisito para avanzar
- Los cambios se registran en bitácora

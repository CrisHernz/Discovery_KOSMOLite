---
description: Cierra la iteración actual y prepara la siguiente
agent: orquestador-dcu
---

Cierra la iteración activa del proyecto. Antes de cerrar, verifica que la evaluación esté cerrada: `SESION-PRUEBA` con transcripción adjunta y analizada, `EVAL-HEURISTICA` y `RECOMENDACION` registradas, y requisitos derivados (`NECESIDAD`/`INSIGHT`/`HISTORIA`) cuando corresponda. Si falta alguna condición, no cierres la iteración e informa cuál falta. Realiza lo siguiente: 1) Lee PROJECT_STATUS.md y `06-iteracion/ITERACION-NNN.md` para obtener el estado actual. 2) Toma un snapshot completo del estado actual y guárdalo en _traceability/iterations/iter-NNN.md (siendo NNN el número de iteración que se cierra). 3) Actualiza _traceability/iterations/registry.json con métricas finales (SUS, features, insights, personas, lección principal). 4) Si hay métricas de sesiones en 05-evaluacion/sesiones/, inclúyelas. 5) Pasa los pendientes a la siguiente iteración. 6) Marca `iteration_status: closed` en `06-iteracion/ITERACION-NNN.md` y resetea PROJECT_STATUS.md con iteración+1. 7) Actualiza checkpoint.json. 8) Registra en bitácora con `/dcu-bitacora`.

---
artifact_id: "PROTOCOLO-001"
artifact_type: "moderation_protocol"
title: "Protocolo de moderación — KOSMO (formativa, PO)"
version: "1.1.0"
status: draft
related_plan: "PLAN-PRUEBA-001"
sources: ["PLAN-PRUEBA-001", "SESION-PRUEBA-001-transcripcion"]
related_artifacts: ["PLAN-PRUEBA-001", "TAREA-PRUEBA-007", "TAREA-PRUEBA-008", "TAREA-PRUEBA-009", "TAREA-PRUEBA-010", "TAREA-PRUEBA-011", "TAREA-PRUEBA-012", "SESION-PRUEBA-001"]
tags: ["evaluacion", "protocolo", "moderacion", "KOSMO", "PO"]

approval:
  required: true
  status: pending
  reviewed_by: null
  reviewed_at: null
  comments: ""
  requested_changes: []

change_history:
  - version: "1.1.0"
    changed_at: "2026-10-28T00:00:00Z"
    changed_by: "opencode"
    change_description: "Se alinea el protocolo con la sesión real: 6 tareas, 22:27 y consentimiento verbal."
    previous_status: "draft"
---

# Protocolo de moderación — KOSMO (formativa, PO)

## 1. Identificación

- **ID:** `PROTOCOLO-001`
- **Plan:** `PLAN-PRUEBA-001`
- **Nombre:** Protocolo de moderación — KOSMO, sesión formativa con PO
- **Versión:** 1.1.0
- **Duración total:** 30 minutos planificados; 22:27 reales

## 2. Presentación

```
Hola [Nombre del moderador]. Gracias por participar en esta sesión de evaluación.

Vamos a probar un prototipo de KOSMO. Lo que nos interesa es ver cómo interactúa con él
y obtener sus decisiones como Product Owner.

No hay respuestas correctas o incorrectas. Queremos ver qué funciona y qué no para mejorar el producto.

¿Tiene alguna pregunta antes de comenzar?
```

## 3. Propósito explicado al participante

- Le estamos mostrando un prototipo no terminado
- Queremos observar cómo interactúa con él como usuario
- Sus comentarios y decisiones nos ayudarán a mejorar
- La información es confidencial; en el análisis se usa `PARTICIPANTE-001`
- La anonimización es parcial porque el PO es una persona conocida

## 4. Consentimiento

- [x] El PO es stakeholder directo — consentimiento verbal registrado al inicio
- [x] Información sobre grabación explicada
- [x] Derecho de retirada explicado
- [x] Preguntas sobre consentimiento respondidas
- [ ] Formulario escrito de consentimiento (no registrado)

## 5. Permiso de grabación

```
Vamos a grabar la sesión (pantalla y audio) solo con fines de análisis.
Los datos se usarán solo para el análisis del proyecto y se anonimizarán parcialmente.
¿Está de acuerdo?
```

**Registro real:** consentimiento verbal al inicio; grabación de audio y pantalla/transcripción. No se registró video ni formulario escrito.

## 6. Aclaración de que se prueba el producto

```
Recuerde: no estamos evaluando su capacidad. Estamos evaluando el producto.
Si tiene dificultades, es una señal de que el producto necesita mejorar,
no de que usted está haciendo algo mal.
```

## 7. Preguntas iniciales (0:00 - 3:00)

1. ¿Cómo describiría KOSMO en una frase?
2. ¿Qué espera que haga KOSMO por sus usuarios?
3. ¿Cuál cree que es el mayor valor de KOSMO?

## 8. Instrucciones de pensar en voz alta

```
Durante la prueba, le pediremos que nos vaya diciendo lo que piensa mientras
realiza las tareas. No hay una forma correcta o incorrecta de hacerlo.
Solo díganos qué está pensando, qué busca, qué le llama la atención,
o si tiene alguna duda.
```

**Decisión de método:** Se utilizará pensamiento en voz alta
**Justificación:** Permite capturar el razonamiento del PO como usuario proxy

## 9. Orden de tareas

| Orden | Tarea | Tiempo real | Notas |
|-------|-------|-------------|-------|
| 1 | `TAREA-PRUEBA-007` | 00:01:08 | Explorar la pantalla principal |
| 2 | `TAREA-PRUEBA-008` | 00:02:48 | Crear el proyecto “Barbería” |
| 3 | `TAREA-PRUEBA-009` | 00:02:24 | Revisar, corregir y aprobar el documento |
| 4 | `TAREA-PRUEBA-010` | 00:02:10 | Revisar y ajustar actores |
| 5 | `TAREA-PRUEBA-011` | 00:01:56 | Revisar y confirmar funcionalidades |
| 6 | `TAREA-PRUEBA-012` | 00:00:56 | Revisar requisitos y confirmar alcance |

## 10. Cronograma real de la sesión (22:27)

| Bloque | Tiempo | Actividad | Notas |
|--------|--------|-----------|-------|
| **00:00–04:35** | 4:31 | **Apertura y preparación técnica** | Ingreso, pantalla compartida y reapertura de la app |
| **04:35–04:47** | 0:12 | **Instrucciones** | Anuncio de 8 tareas |
| **04:47–05:55** | 1:08 | **Tarea 1: TAREA-PRUEBA-007** | Explorar la pantalla principal |
| **05:56–08:44** | 2:48 | **Tarea 2: TAREA-PRUEBA-008** | Crear el proyecto |
| **08:44–11:08** | 2:24 | **Tarea 3: TAREA-PRUEBA-009** | Documento |
| **11:10–13:20** | 2:10 | **Tarea 4: TAREA-PRUEBA-010** | Actores |
| **13:20–15:16** | 1:56 | **Tarea 5: TAREA-PRUEBA-011** | Funcionalidades |
| **15:16–16:12** | 0:56 | **Tarea 6: TAREA-PRUEBA-012** | Requisitos y alcance |
| **16:15–22:27** | 6:12 | **Entrevista post-test** | Experiencia, facilidad y oportunidades |
| **—** | — | **Decisiones del PO** | No se registraron decisiones formales |

**Nota:** el moderador anunció 8 tareas, pero solo se ejecutaron 6. No se documentan las tareas 7–8.

## 11. Reglas de intervención

### El moderador DEBE:

- Observar en silencio mientras el participante trabaja
- Registrar tiempo, errores y asistencia
- Mantener demeanor neutro y acogedor
- Anotar observaciones relevantes
- Respetar estrictamente los 30 minutos

### El moderador NO DEBE:

- Ayudar al participante a completar la tarea
- Expresar frustración o sorpresa
- Sugerir la solución correcta
- Interponer opiniones personales
- Mirar la pantalla del participante de forma que pueda influir
- Extender la sesión más de 30 minutos

## 12. Niveles de asistencia

| Nivel | Cuándo usar | Qué decir |
|-------|-------------|-----------|
| Ninguna | Participante trabaja sin problemas | — |
| Aclaración | Participante no entiende la instrucción | "¿Necesita que repita la instrucción?" |
| Pista general | Participante estancado sin resultado 60s | "¿Qué busca en la pantalla?" |
| Pista específica | Participante estancado sin resultado 120s | "Mire la parte superior de la pantalla" |
| Instrucción directa | Participante estancado sin resultado 180s | "Clickee en el botón que dice 'Empezar'" |
| Finalización | Participante no puede continuar | "Continuemos con la siguiente tarea" |

## 13. Preguntas neutrales

- ¿Qué está pensando?
- ¿Qué busca?
- ¿Qué espera que pase?
- ¿Cómo se siente con lo que está viendo?
- ¿Hay algo que le llame la atención?

## 14. Preguntas prohibidas o inductivas

- ¿No le parece fácil?
- ¿Le gusta el diseño?
- ¿No encontró el botón?
- ¿Por qué no hace clic aquí?
- Cualquier pregunta que sugiera la respuesta correcta

## 15. Preguntas posteriores a cada tarea

### Post-tarea 1 (después de TAREA-PRUEBA-007)
- ¿Qué esperaba encontrar cuando empezó?
- ¿Fue fácil saber qué escribir?

### Post-tarea 2 (después de TAREA-PRUEBA-008)
- ¿Le pareció correcto lo que KOSMO entendió?
- ¿Las preguntas que le hicieron fueron claras?

### Post-tarea 3 (después de TAREA-PRUEBA-009)
- ¿Fue fácil encontrar cómo corregir?
- ¿La corrección se reflejó como esperaba?

### Post-tarea 4 (después de TAREA-PRUEBA-010)
- ¿Los actores representan el negocio?
- ¿Fue claro cómo editarlos?

### Post-tarea 5 (después de TAREA-PRUEBA-011)
- ¿Las funcionalidades son comprensibles?
- ¿Fue claro cómo confirmarlas?

### Post-tarea 6 (después de TAREA-PRUEBA-012)
- ¿Los requisitos representan lo que necesita la aplicación?
- ¿Fue claro cómo confirmar el alcance?

### Preguntas finales (después de las 6 tareas)

1. ¿Cómo describiría esta experiencia general?
2. ¿Qué fue lo más fácil?
3. ¿Qué fue lo más difícil?
4. ¿Usaría este producto? ¿Por qué?
5. ¿Algo más que quiera comentar?

## 16. Bloque de decisiones del PO (23-28 min)

**Nota:** Este bloque es exclusivo para el rol de PO, no de usuario proxy.

| # | Decisión | Opciones | Tiempo |
|---|----------|----------|--------|
| DEC-001 | Aprobación del alcance MVP | Aprobado / Aprobado con cambios / Rechazado | 1 min |
| DEC-002 | Validación de dirección visual | Aprobado / Aprobado con cambios / Rechazado | 1 min |
| DEC-003 | Autorización para pruebas con usuarios | Aprobado / Pendiente / Requiere evidencia | 1 min |
| DEC-004 | Prioridades para el siguiente Sprint | Lista priorizada | 1 min |
| DEC-005 | Aprobación de criterios de aceptación | Aprobado / Aprobado con cambios / Rechazado | 1 min |

## 17. Cierre (post-test)

```
Muchas gracias por su tiempo y sus comentarios. Sus decisiones son muy valiosas para nosotros.

Los datos de esta sesión serán tratados de forma confidencial y anónima.

Próximos pasos: [Resumir decisiones tomadas y acciones pendientes].

Si tiene alguna pregunta adicional, puede contactarnos en [correo].
```

## 18. Manejo de abandono

- Agradecer la participación
- Registrar motivo si se proporciona
- Completar formulario de cierre
- No presionar para continuar

## 19. Manejo de incidentes técnicos

- Registrar el incidente
- Determinar si la tarea puede continuar
- Si no puede, marcar como `invalidated`
- No convertir incidente técnico en fallo de usabilidad

## 20. Protección de datos

- Datos almacenados en el repositorio del proyecto
- Acceso solo por equipo de evaluación
- El participante es el PO y stakeholder directo
- Anonimización parcial (participante conocido)

## 21. Checklist del moderador

### Pre-sesión
- [x] Prototipo verificado y funcionando
- [x] Consentimiento preparado
- [x] Grabación configurada
- [x] Cronómetro disponible
- [x] Plantilla de sesión lista (`SESION-PRUEBA-001`)
- [ ] Decisiones del PO preparadas (`DEC-001` a `DEC-005`)

### Durante la sesión
- [x] Consentimiento verbal registrado
- [x] Grabación iniciada
- [x] Tiempo registrado por tarea
- [x] Errores registrados
- [x] Asistencia registrada
- [x] Observaciones anotadas
- [ ] Cronograma respetado (30 min) — la sesión duró 22:27

### Post-sesión
- [x] Grabación detenida
- [x] Datos verificados
- [x] Sesión guardada (`SESION-PRUEBA-001`)
- [x] Participante agradecido
- [ ] Decisiones del PO documentadas — no se registraron decisiones formales

## Reglas

1. El pensamiento en voz alta es una decisión, no una obligación.
2. Las preguntas deben ser neutrales y no inductivas.
3. La asistencia se registra, no se oculta.
4. Los incidentes técnicos se separan de fallos de usabilidad.
5. El moderador no evalúa al participante.
6. La sesión NO puede exceder 30 minutos.
7. El bloque de decisiones del PO es independiente de las tareas de usuario.

## Relaciones

- Plan: `PLAN-PRUEBA-001`
- Tareas: `TAREA-PRUEBA-007`, `TAREA-PRUEBA-008`, `TAREA-PRUEBA-009`, `TAREA-PRUEBA-010`, `TAREA-PRUEBA-011`, `TAREA-PRUEBA-012`
- Sesiones: `SESION-PRUEBA-001`
- Transcripción: `SESION-PRUEBA-001-transcripcion`

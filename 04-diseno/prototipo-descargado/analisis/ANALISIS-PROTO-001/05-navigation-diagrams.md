# 05 — Diagramas de navegación

## 5.1 Flujo general

```mermaid
flowchart TD
  HOME["PANTALLA-PROTO-001<br/>Página principal"]
  NEW1["OVL-001<br/>Nombre"]
  NEW2["OVL-002<br/>Idea"]
  NEW3["OVL-003<br/>Aclaración"]
  NEW4["OVL-004<br/>Confirmación"]
  E1["PANTALLA-PROTO-002<br/>Comprender el negocio"]
  E2["PANTALLA-PROTO-003<br/>Lo que hará la aplicación"]
  HEALTH["OVL-010<br/>Resumen de salud"]
  E3["PANTALLA-PROTO-004<br/>Validar el comportamiento"]
  FINAL["OVL-016<br/>Revisión final"]
  HOME -->|"Nuevo proyecto"| NEW1
  NEW1 -->|"Continuar"| NEW2
  NEW2 -->|"Analizar idea"| NEW3
  NEW3 -->|"Continuar"| NEW4
  NEW4 -->|"Confirmar y crear"| E1
  HOME -->|"Abrir / proyecto"| E2
  E1 -->|"Proyectos"| HOME
  E1 -->|"Continuar (aprobado)"| E2
  E2 -->|"Etapa anterior"| E1
  E2 -->|"Continuar"| HEALTH
  HEALTH -->|"Continuar a Etapa 3"| E3
  E3 -->|"Etapa anterior"| E2
  E3 -->|"Revisar preparación"| FINAL
  E2 -->|"Revisar preparación"| FINAL
```

## 5.2 Overlays del workspace

```mermaid
flowchart LR
  W["PANTALLA-PROTO-002 / PANTALLA-PROTO-003 / PANTALLA-PROTO-004"]
  AI["OVL-008<br/>Asistente KOSMO"]
  HIST["OVL-009<br/>Historial"]
  TOAST["OVL-017<br/>Aviso de impacto"]
  REQ["OVL-011<br/>Requisitos"]
  SCOPE["OVL-012<br/>Alcance MVP"]
  ENTITY["OVL-013<br/>Actor / funcionalidad / requisito"]
  HEALTH["OVL-010<br/>Salud Etapa 2"]
  PROG["OVL-018<br/>Progreso por actor"]
  FEATDEL["OVL-014<br/>Eliminar funcionalidad"]
  EDIT["OVL-015<br/>Editar sección"]
  FINAL["OVL-016<br/>Revisión final"]
  W -->|"Abrir asistente"| AI
  W -->|"Historial"| HIST
  W -->|"Cambio aplicado"| TOAST
  W -->|"Ver requisitos"| REQ
  W -->|"Revisar alcance"| SCOPE
  W -->|"Crear / editar entidad"| ENTITY
  W -->|"Continuar desde Etapa 2"| HEALTH
  W -->|"Ver desglose"| PROG
  W -->|"Eliminar funcionalidad"| FEATDEL
  W -->|"Editar sección"| EDIT
  W -->|"Revisar preparación"| FINAL
```

## 5.3 Flujo de proyecto nuevo

```mermaid
flowchart TD
  P1["Nombre y descripción"]
  P2["Idea en lenguaje natural"]
  P3["Aclaración: quién gestiona la agenda"]
  P4["Confirmación de lo entendido"]
  WS["Workspace Etapa 1"]
  P1 -->|"Continuar"| P2
  P2 -->|"Analizar idea"| P3
  P3 -->|"Continuar"| P4
  P4 -->|"Confirmar y crear proyecto"| WS
```

## 5.4 Flujo de Etapa 2

```mermaid
flowchart TD
  E2["PANTALLA-PROTO-003"]
  ACTOR["Actor sugerido"]
  CAP["Pregunta de capacidades"]
  SEG["Revisión de segmentación"]
  CONF["Funcionalidades confirmadas"]
  REQ["Requisitos"]
  MVP["Alcance del MVP"]
  HEALTH["Resumen de salud"]
  E3["PANTALLA-PROTO-004"]
  E2 --> ACTOR
  ACTOR -->|"Confirmar actor"| CAP
  CAP -->|"Ya terminé"| SEG
  SEG -->|"Confirmar funcionalidades"| CONF
  CONF -->|"Ver requisitos"| REQ
  CONF -->|"Revisar alcance"| MVP
  CONF -->|"Continuar"| HEALTH
  HEALTH --> E3
```

## 5.5 Correspondencia con transiciones

| Diagrama | Transiciones |
|----------|--------------|
| 5.1 Flujo general | `TR-01`–`TR-14` |
| 5.2 Overlays del workspace | `TR-10`, `TR-15`–`TR-19` |
| 5.3 Proyecto nuevo | `TR-01`–`TR-05` |
| 5.4 Etapa 2 | `TR-08`, `TR-10`, `TR-17`–`TR-19` |

---
title: "Requisitos — edición híbrida (documento de trabajo)"
version: "1.0.0"
created_at: "2026-09-14T00:00:00Z"
created_by: "opencode"
status: working_document
---

# Requisitos — edición híbrida (documento de trabajo)

> Derivan de NECESIDAD-002, HISTORIA-016–HISTORIA-024 y MAPA-NAVEGACION-001. Cada fila traza a necesidad, historia, journey, escenario, componente y pantalla.

## Edición manual

| ID | Requisito | Necesidad | Historia | Journey | Escenario | Componente | Pantalla |
|----|-----------|-----------|----------|---------|-----------|------------|--------|
| R-M1 | Entrar en modo edición, guardar/cancelar, conservar anterior, registrar cambio, avisar si estaba aprobado, mantener navegación | NECESIDAD-002 n.º 1 | HISTORIA-016 | Camino manual | Edición manual | Sección editable | Todas editables |

## Edición asistida (chat simulado)

| ID | Requisito | Necesidad | Historia | Journey | Escenario | Componente | Pantalla |
|----|-----------|-----------|----------|---------|-----------|------------|--------|
| R-A1 | Abrir chat desde la sección con contexto actual | NECESIDAD-002 n.º 2 (H) | HISTORIA-017 | Camino asistido | Edición asistida | Panel chat | Todas |
| R-A2 | Localizar artefacto/campo de origen y mostrarlo | NECESIDAD-002 n.º 3 | HISTORIA-019 | Desde derivado | Corrección derivado | Enlace Ver origen | Todas |
| R-A3 | Proponer valor con comparación antes/después | NECESIDAD-002 n.º 4 | HISTORIA-018 | Camino asistido | Edición asistida | Previa | Panel |
| R-A4 | Aprobar, editar o cancelar; jamás modificar sin aprobación | NECESIDAD-002 n.º 4 | HISTORIA-018 | Camino asistido | Edición asistida | Selector | Panel |
| R-A5 | Marcar propuesta como pendiente de confirmación | NECESIDAD-002 n.º 4 | HISTORIA-018 | Camino asistido | Edición asistida | Indicador | Panel |

## Análisis de impacto

| ID | Requisito | Necesidad | Historia | Journey | Escenario | Componente | Pantalla |
|----|-----------|-----------|----------|---------|-----------|------------|--------|
| R-I1 | Localizar relaciones descendentes; potencial vs confirmado; resumen compacto | NECESIDAD-002 n.º 5 (P) | HISTORIA-020 | Revisión F4–F5 | Impacto | Panel impacto | Requisitos/specs |
| R-I2 | Permitir revisar más tarde; evitar regeneración global | NECESIDAD-002 n.º 5 (P) | HISTORIA-021 | Revisión F4–F5 | Impacto | Aviso impacto | Panel |
| R-I3 | Decidir qué derivados se aplican | NECESIDAD-002 n.º 4 | HISTORIA-021 | Revisión F4–F5 | Impacto | Revisión derivados | Panel |
| R-I4 | Marcar derivados `needs_review` sin sobrescribir | NECESIDAD-002 n.º 4 | HISTORIA-021 | Revisión F4–F5 | Regla impacto | (lógica) | — |

## Historial

| ID | Requisito | Necesidad | Historia | Journey | Componente |
|----|-----------|-----------|----------|---------|------------|
| R-H1 | Autor, fecha, modo, anterior/nuevo, motivo, aprobación, afectados | NECESIDAD-002 n.º 7 (P) | HISTORIA-023 | Transversal | Registro historial |
| R-H2 | Consulta bajo demanda (no permanente) | NECESIDAD-002 n.º 7 (P) | HISTORIA-023 | Transversal | Botón historial |
| R-H3 | Pendientes no críticos no bloquean; recuerdo antes de aprobación final | NECESIDAD-002 n.º 8 (P) | HISTORIA-024 | No disponible | Indicador pendiente |

## Usabilidad (calidad)

Máximo 3 estados visibles · indicadores compactos · lenguaje no técnico · edición por teclado con foco visible · mensajes comprensibles · sin pérdida de datos. Ver MAPA-NAVEGACION-001 (estados) y FUNDAMENTOS-001 (tokens).

*(H) = hipótesis · (P) = decisión de producto — ver NECESIDAD-002.*

# Anexo XII — Agente orquestador-dcu

| Campo | Valor |
|---|---|
| Tipo | Agente |
| Archivo fuente | `.opencode/agents/orquestador-dcu.md` |
| Copia en este anexo | `AGENTE.md` |
| Anexo del documento | ANEXO-XII |
| Estado | Copia literal, sin ediciones |

## Para qué sirve

Coordina el ciclo completo: lee checkpoint.json, verifica compuertas, delega en los subagentes, registra handoffs y solicita aprobaciones humanas. No sustituye la decisión de la persona investigadora.

## Uso en el documento

Se cita en la sección de iteración para explicar cómo el orquestador consolida la evaluación y habilita el retorno del ciclo.

## Integridad

El hash SHA-256 de esta copia está en `anexos/manifiesto.json` y en `anexos/SHA256SUMS`. Para verificar desde la raíz del repositorio:

```bash
sha256sum -c anexos/SHA256SUMS
```

> No editar esta copia. Si el framework cambia, vuelve a copiar el archivo y regenera el manifiesto con `node anexos/_scripts/generar-manifiesto.mjs`.

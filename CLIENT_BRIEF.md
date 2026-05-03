# Client Brief — Dev Daily Agent

## 1) Contexto
Soy desarrollador y necesito reducir fricción en tareas repetitivas del día a día: capturar notas rápidas, convertirlas en acciones, y mantener un registro consultable de decisiones técnicas.

Queremos un proyecto con **frontend + backend**, **complejidad decente** y que se pueda extender durante el semestre hacia un agente multimodal (incluyendo voz).

## 2) Problema
- Las ideas se pierden entre tabs, chats y notas sueltas.
- Las “acciones” (TODOs) no quedan alineadas con el contexto (issue/PR/commit).
- Quiero un loop conversacional (hoy texto, luego voz) con memoria básica y eventos en tiempo real.

## 3) Objetivo del producto (MVP del semestre)
Construir un **asistente conversacional para el día a día** con:
- **Chat en tiempo real** (WebSocket) y fallback a HTTP.
- **Persistencia** (historial, “tareas”, tags, y búsquedas) en el backend.
- **Integraciones** progresivas: GitHub Issues, recordatorios, y eventualmente voz (STT/LLM/TTS).

## 4) Usuarios y casos de uso
- **Usuario principal**: yo (desarrollador).
- **Casos de uso**:
  - “Resume este contexto y créame una tarea”
  - “Guarda decisión técnica con tag”
  - “Recuérdame X mañana”
  - “Convierte conversación en issues”

## 5) Alcance de la primera entrega (esta entrega inicial)
- Monorepo Node:
  - `apps/api`: Express + WebSocket, endpoint de chat mínimo.
  - `apps/web`: React UI mínima para enviar mensajes y mostrar respuestas.
- Documentación:
  - README profesional con pasos de ejecución.
  - Set de issues redactadas para el backlog.

## 6) Fuera de alcance (por ahora)
- STT/LLM/TTS real.
- Persistencia definitiva y auth.
- Integración real con GitHub (se deja planificado).

## 7) Criterios de éxito (primeras semanas)
- Levantar web + api localmente en <5 min.
- Enviar mensaje desde la web y recibir respuesta por WS/HTTP.
- Tener backlog claro y evolutivo en issues.


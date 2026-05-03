# Issue: Persistencia de historial y “tareas”

## Objetivo
Persistir conversaciones y permitir convertir mensajes en “tareas” (TODOs) con estado.

## Alcance
- Diseñar modelo (Conversation, Message, Task).
- Implementar persistencia (SQLite recomendado para local).
- Endpoints:
  - GET/POST conversaciones
  - GET/POST mensajes
  - CRUD tareas

## Criterios de aceptación
- Al recargar la web, el historial se puede volver a cargar desde la API.
- Se puede crear una tarea desde un mensaje.


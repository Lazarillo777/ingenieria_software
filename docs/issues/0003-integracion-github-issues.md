# Issue: Integración con GitHub Issues (crear desde la app)

## Objetivo
Crear issues en GitHub desde el backend, a partir de mensajes o tareas.

## Alcance
- Autenticación con GitHub (PAT en `.env`, luego OAuth si aplica).
- Endpoint `POST /api/github/issues` que reciba:
  - repo
  - title
  - body
  - labels
- UI: botón “Crear issue” desde una tarea.

## Criterios de aceptación
- Crear un issue real en el repo configurado.
- Manejo de errores (rate limit, credenciales inválidas).


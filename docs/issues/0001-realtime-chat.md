# Issue: Realtime chat robusto (WS + reconexión)

## Objetivo
Mejorar el loop en tiempo real del chat: conexión WebSocket robusta, reconexión con backoff, y estados claros en UI.

## Alcance
- Reconexión automática (backoff exponencial).
- Heartbeat/ping para detectar conexiones muertas.
- Manejo de errores y mensajes no-JSON.
- UI: indicador de estado y reintento manual.

## Criterios de aceptación
- Si el backend cae y vuelve a levantar, la UI se reconecta y puede enviar mensajes.
- La UI muestra estados: connecting/connected/disconnected.
- No hay crash en frontend ante mensajes inválidos.

## Notas
Hoy existe un WS mínimo en `apps/api/src/index.ts` y un cliente simple en `apps/web/src/App.tsx`.


# Issue: “Loop de voz” (STT/LLM/TTS) — spike

## Objetivo
Hacer un spike para integrar voz (mínimo viable) y entender la arquitectura tipo Pipecat/LiveKit, pero en JS/TS.

## Alcance (spike)
- Captura de micrófono en web (Web Audio API).
- Envío de audio chunks al backend (WS).
- STT (proveedor a definir) → texto.
- LLM (proveedor a definir) → respuesta.
- TTS → audio reproducible en el cliente.

## Criterios de aceptación
- Demo mínima end-to-end: hablar 1 frase y escuchar respuesta.
- Documento de decisiones técnicas: latencia, streaming, formato de audio, costos.


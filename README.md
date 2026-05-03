# Proyecto Integrado — Dev Daily Agent

Aplicación full-stack (React + Node) para construir, durante el semestre, un **asistente conversacional útil para el día a día de un desarrollador**.

## Qué hay en esta entrega inicial
- **Frontend**: `apps/web` (React + Vite)
- **Backend**: `apps/api` (Express + WebSocket)
- **Brief**: `CLIENT_BRIEF.md`
- **Backlog (issues)**: `docs/issues/` y templates en `.github/ISSUE_TEMPLATE/`

Hoy el “agente” responde con un **echo determinista** (sin LLM). La intención es dejar la arquitectura lista para agregar memoria, herramientas e integraciones.

## Cómo estamos aplicando el flujo “AFK Agent”
Siguiendo el espíritu del artículo *Running Your AFK Agent*:
- **Brief → Backlog → Implementación incremental**: empezamos por `CLIENT_BRIEF.md` y el backlog en issues.
- **Entregas pequeñas**: el objetivo es tener un “vertical slice” funcional desde el inicio (UI ↔ API).
- **Trabajo guiado por issues**: cada siguiente paso del semestre está expresado como issue claro y testeable.

## Requisitos
- Node.js 20+ (recomendado)
- npm 10+

## Ejecutar en local
Desde la raíz:

```bash
npm run install:all
npm run dev
```

- Web: `http://localhost:5173`
- API: `http://localhost:8787/health`
- WS: `ws://localhost:8787/ws`

### Variables de entorno
El frontend usa:
- `apps/web/.env.example` (copia a `.env` si quieres cambiar URLs)

## Estructura
```
.
├─ apps/
│  ├─ api/        # Express + WebSocket (TypeScript)
│  └─ web/        # React (TypeScript)
├─ docs/issues/   # Issues listas para crear en GitHub
├─ CLIENT_BRIEF.md
└─ package.json   # npm workspaces
```

## Próximos pasos
Revisa `docs/issues/` para el plan de trabajo: persistencia, “memoria”, auth, y luego el salto a voz (STT/LLM/TTS).


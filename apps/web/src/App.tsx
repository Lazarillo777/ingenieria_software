import { useEffect, useMemo, useRef, useState } from "react";
import "./App.css";

const API_URL = import.meta.env.VITE_API_URL ?? "http://localhost:8787";
const WS_URL =
  import.meta.env.VITE_WS_URL ?? API_URL.replace(/^http/, "ws") + "/ws";

type ChatLine = { id: string; from: "me" | "api"; text: string };

function App() {
  const [message, setMessage] = useState("");
  const [lines, setLines] = useState<ChatLine[]>([]);
  const [wsStatus, setWsStatus] = useState<
    "disconnected" | "connecting" | "connected"
  >("connecting");

  const wsRef = useRef<WebSocket | null>(null);
  const canSend = message.trim().length > 0;

  const wsEnabled = useMemo(() => true, []);

  useEffect(() => {
    if (!wsEnabled) return;

    const ws = new WebSocket(WS_URL);
    wsRef.current = ws;

    ws.addEventListener("open", () => setWsStatus("connected"));
    ws.addEventListener("close", () => setWsStatus("disconnected"));
    ws.addEventListener("error", () => setWsStatus("disconnected"));
    ws.addEventListener("message", (evt) => {
      try {
        const data = JSON.parse(String(evt.data)) as
          | { type: "hello" }
          | { type: "reply"; reply: string };
        if (data.type === "reply") {
          setLines((prev) => [
            ...prev,
            { id: crypto.randomUUID(), from: "api", text: data.reply },
          ]);
        }
      } catch {
        // ignore
      }
    });

    return () => {
      ws.close();
      wsRef.current = null;
    };
  }, [wsEnabled]);

  async function sendHttp(text: string) {
    const res = await fetch(`${API_URL}/api/chat`, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ message: text }),
    });
    const json = (await res.json()) as
      | { ok: true; reply: string }
      | { ok: false; error: unknown };
    if (!("ok" in json) || json.ok !== true) {
      throw new Error("Bad response");
    }
    setLines((prev) => [
      ...prev,
      { id: crypto.randomUUID(), from: "api", text: json.reply },
    ]);
  }

  async function onSend() {
    const text = message.trim();
    if (!text) return;

    setLines((prev) => [
      ...prev,
      { id: crypto.randomUUID(), from: "me", text },
    ]);
    setMessage("");

    const ws = wsRef.current;
    if (ws && ws.readyState === WebSocket.OPEN) {
      ws.send(text);
      return;
    }

    await sendHttp(text);
  }

  return (
    <div className="page">
      <header className="header">
        <div>
          <h1>Dev Daily Agent (Entrega Inicial)</h1>
          <p className="subtitle">
            Frontend (React) ↔ Backend (Express + WebSocket). Próximo: integrar
            STT/LLM/TTS.
          </p>
        </div>
        <div className="pill" data-status={wsStatus}>
          WS: {wsStatus}
        </div>
      </header>

      <main className="card">
        <div className="chat">
          {lines.length === 0 ? (
            <div className="empty">
              Escribe un mensaje. Si el WebSocket está conectado, responde por
              streaming; si no, usa HTTP.
            </div>
          ) : (
            lines.map((l) => (
              <div key={l.id} className={`line ${l.from}`}>
                <span className="who">{l.from === "me" ? "Tú" : "API"}</span>
                <span className="text">{l.text}</span>
              </div>
            ))
          )}
        </div>

        <div className="composer">
          <input
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Mensaje…"
            onKeyDown={(e) => {
              if (e.key === "Enter") onSend();
            }}
          />
          <button type="button" disabled={!canSend} onClick={onSend}>
            Enviar
          </button>
        </div>
        <div className="meta">
          API: <code>{API_URL}</code> · WS: <code>{WS_URL}</code>
        </div>
      </main>
    </div>
  );
}

export default App;

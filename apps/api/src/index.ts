import express from "express";
import cors from "cors";
import http from "http";
import { WebSocketServer } from "ws";
import { z } from "zod";

const PORT = Number(process.env.PORT ?? 8787);
const CLIENT_ORIGIN = process.env.CLIENT_ORIGIN ?? "http://localhost:5173";

const app = express();
app.use(cors({ origin: CLIENT_ORIGIN }));
app.use(express.json({ limit: "256kb" }));

app.get("/health", (_req, res) => {
  res.json({ ok: true });
});

const ChatRequestSchema = z.object({
  message: z.string().min(1).max(2000),
});

app.post("/api/chat", (req, res) => {
  const parsed = ChatRequestSchema.safeParse(req.body);
  if (!parsed.success) {
    return res.status(400).json({ ok: false, error: parsed.error.flatten() });
  }

  const { message } = parsed.data;
  // Initial milestone: deterministic "agent" reply (no real LLM yet).
  const reply = `Echo (backend): ${message}`;

  return res.json({ ok: true, reply });
});

const server = http.createServer(app);

const wss = new WebSocketServer({ server, path: "/ws" });
wss.on("connection", (socket) => {
  socket.send(JSON.stringify({ type: "hello", ts: Date.now() }));

  socket.on("message", (raw) => {
    const text = raw.toString("utf8");
    socket.send(
      JSON.stringify({
        type: "reply",
        ts: Date.now(),
        reply: `Echo (ws): ${text}`,
      })
    );
  });
});

server.on("error", (err: NodeJS.ErrnoException) => {
  if (err.code === "EADDRINUSE") {
    // eslint-disable-next-line no-console
    console.error(
      `[api] Port ${PORT} is already in use. Stop the other process or set PORT, e.g. PORT=8790`
    );
    // eslint-disable-next-line no-console
    console.error(
      `[api] Windows: netstat -ano | findstr ":${PORT}"  then  taskkill /PID <pid> /F`
    );
    process.exit(1);
  }
  throw err;
});

server.listen(PORT, () => {
  // eslint-disable-next-line no-console
  console.log(`[api] listening on http://localhost:${PORT}`);
  // eslint-disable-next-line no-console
  console.log(`[api] ws available at ws://localhost:${PORT}/ws`);
});


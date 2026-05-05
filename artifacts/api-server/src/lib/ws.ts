import { WebSocketServer, WebSocket } from "ws";
import type { Server as HttpServer } from "http";
import { logger } from "./logger";

interface Room {
  code: string;
  host: WebSocket | null;
  client: WebSocket | null;
  created: number;
}

interface Session {
  room: Room | null;
  role: "host" | "client" | null;
}

const rooms = new Map<string, Room>();
const sessions = new Map<WebSocket, Session>();
const waitingQueue: WebSocket[] = [];

function getSess(ws: WebSocket): Session {
  let s = sessions.get(ws);
  if (!s) {
    s = { room: null, role: null };
    sessions.set(ws, s);
  }
  return s;
}

function dropFromQueue(ws: WebSocket): void {
  const i = waitingQueue.indexOf(ws);
  if (i !== -1) waitingQueue.splice(i, 1);
}

export function listOpenRooms(): { code: string; age: number }[] {
  const now = Date.now();
  const out: { code: string; age: number }[] = [];
  for (const [code, room] of rooms) {
    if (
      !room.client &&
      room.host &&
      room.host.readyState === room.host.OPEN
    ) {
      out.push({ code, age: Math.floor((now - room.created) / 1000) });
    }
  }
  out.sort((a, b) => a.age - b.age);
  return out.slice(0, 20);
}
const ALPH = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";

function genCode(): string {
  let c = "";
  for (let i = 0; i < 4; i++)
    c += ALPH[Math.floor(Math.random() * ALPH.length)];
  return c;
}

function send(ws: WebSocket | null, msg: unknown): void {
  if (ws && ws.readyState === ws.OPEN) {
    try {
      ws.send(JSON.stringify(msg));
    } catch {
      /* ignore */
    }
  }
}

export function attachWS(server: HttpServer): void {
  const wss = new WebSocketServer({ server, path: "/api/ws" });

  wss.on("connection", (ws) => {
    const sess = getSess(ws);

    ws.on("message", (raw) => {
      let msg: { t?: string; [k: string]: unknown };
      try {
        msg = JSON.parse(raw.toString());
      } catch {
        return;
      }

      if (msg.t === "create") {
        if (sess.room) {
          send(ws, { t: "err", m: "Already in a room" });
          return;
        }
        let code = genCode();
        while (rooms.has(code)) code = genCode();
        const room: Room = {
          code,
          host: ws,
          client: null,
          created: Date.now(),
        };
        rooms.set(code, room);
        sess.room = room;
        sess.role = "host";
        send(ws, { t: "created", code });
        logger.info({ code }, "room created");
      } else if (msg.t === "join") {
        if (sess.room) {
          send(ws, { t: "err", m: "Already in a room" });
          return;
        }
        const code = String(msg["code"] || "").toUpperCase();
        const room = rooms.get(code);
        if (!room) {
          send(ws, { t: "err", m: "Room not found" });
          return;
        }
        if (room.client) {
          send(ws, { t: "err", m: "Room is full" });
          return;
        }
        if (!room.host || room.host.readyState !== ws.OPEN) {
          send(ws, { t: "err", m: "Host has left" });
          rooms.delete(code);
          return;
        }
        room.client = ws;
        sess.room = room;
        sess.role = "client";
        send(ws, { t: "joined", code });
        send(room.host, { t: "opponent", joined: true });
        logger.info({ code }, "client joined room");
      } else if (msg.t === "state") {
        if (!sess.room || sess.role !== "host") return;
        send(sess.room.client, msg);
      } else if (msg.t === "input") {
        if (!sess.room || sess.role !== "client") return;
        send(sess.room.host, msg);
      } else if (msg.t === "evt") {
        // Only host may emit authoritative events (e.g. gameover)
        if (!sess.room || sess.role !== "host") return;
        send(sess.room.client, msg);
      } else if (msg.t === "pause") {
        if (!sess.room) return;
        const peer = sess.role === "host" ? sess.room.client : sess.room.host;
        send(peer, msg);
      } else if (msg.t === "ready") {
        if (!sess.room) return;
        const peer = sess.role === "host" ? sess.room.client : sess.room.host;
        send(peer, msg);
      } else if (msg.t === "rematch") {
        if (!sess.room) return;
        const peer = sess.role === "host" ? sess.room.client : sess.room.host;
        send(peer, msg);
      } else if (msg.t === "quickplay") {
        if (sess.room) {
          send(ws, { t: "err", m: "Already in a room" });
          return;
        }
        dropFromQueue(ws);
        // Drain stale (closed or already-paired) waiting sockets first.
        while (waitingQueue.length) {
          const head = waitingQueue[0]!;
          const headSess = sessions.get(head);
          if (head.readyState !== ws.OPEN || (headSess && headSess.room)) {
            waitingQueue.shift();
            continue;
          }
          break;
        }
        if (waitingQueue.length > 0) {
          const peer = waitingQueue.shift()!;
          const peerSess = getSess(peer);
          let code = genCode();
          while (rooms.has(code)) code = genCode();
          const room: Room = {
            code,
            host: peer,
            client: ws,
            created: Date.now(),
          };
          rooms.set(code, room);
          // Bind BOTH sockets' session state via the shared registry.
          peerSess.room = room;
          peerSess.role = "host";
          sess.room = room;
          sess.role = "client";
          send(peer, { t: "matched", role: "host", code });
          send(ws, { t: "matched", role: "client", code });
          logger.info({ code }, "quickplay matched");
        } else {
          waitingQueue.push(ws);
          send(ws, { t: "queued" });
        }
      } else if (msg.t === "cancelqueue") {
        dropFromQueue(ws);
        send(ws, { t: "cancelled" });
      } else if (msg.t === "ping") {
        send(ws, { t: "pong", x: msg["x"] });
      }
    });

    ws.on("close", () => {
      dropFromQueue(ws);
      if (sess.room) {
        const peer = sess.role === "host" ? sess.room.client : sess.room.host;
        send(peer, { t: "opponent", left: true });
        if (sess.role === "host") {
          // Also clear the client peer's session binding so they can re-queue.
          if (sess.room.client) {
            const cSess = sessions.get(sess.room.client);
            if (cSess) {
              cSess.room = null;
              cSess.role = null;
            }
          }
          rooms.delete(sess.room.code);
          logger.info({ code: sess.room.code }, "room closed (host left)");
        } else if (sess.room.client === ws) {
          sess.room.client = null;
        }
      }
      sessions.delete(ws);
    });

    ws.on("error", () => {
      /* ignore */
    });
  });

  setInterval(
    () => {
      const now = Date.now();
      for (const [code, room] of rooms) {
        if (now - room.created > 30 * 60 * 1000 && !room.client) {
          rooms.delete(code);
        }
      }
    },
    5 * 60 * 1000,
  );

  logger.info("WebSocket server attached at /api/ws");
}

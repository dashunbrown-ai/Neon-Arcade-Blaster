import { WebSocketServer, WebSocket } from "ws";
import type { Server as HttpServer } from "http";
import { logger } from "./logger";

interface Room {
  code: string;
  host: WebSocket | null;
  client: WebSocket | null;
  created: number;
}

const rooms = new Map<string, Room>();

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
    let myRoom: Room | null = null;
    let myRole: "host" | "client" | null = null;

    ws.on("message", (raw) => {
      let msg: { t?: string; [k: string]: unknown };
      try {
        msg = JSON.parse(raw.toString());
      } catch {
        return;
      }

      if (msg.t === "create") {
        if (myRoom) {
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
        myRoom = room;
        myRole = "host";
        send(ws, { t: "created", code });
        logger.info({ code }, "room created");
      } else if (msg.t === "join") {
        if (myRoom) {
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
        myRoom = room;
        myRole = "client";
        send(ws, { t: "joined", code });
        send(room.host, { t: "opponent", joined: true });
        logger.info({ code }, "client joined room");
      } else if (msg.t === "state") {
        if (!myRoom || myRole !== "host") return;
        send(myRoom.client, msg);
      } else if (msg.t === "input") {
        if (!myRoom || myRole !== "client") return;
        send(myRoom.host, msg);
      } else if (msg.t === "evt") {
        // Only host may emit authoritative events (e.g. gameover)
        if (!myRoom || myRole !== "host") return;
        send(myRoom.client, msg);
      } else if (msg.t === "ready") {
        if (!myRoom) return;
        const peer = myRole === "host" ? myRoom.client : myRoom.host;
        send(peer, msg);
      } else if (msg.t === "rematch") {
        if (!myRoom) return;
        const peer = myRole === "host" ? myRoom.client : myRoom.host;
        send(peer, msg);
      } else if (msg.t === "ping") {
        send(ws, { t: "pong", x: msg["x"] });
      }
    });

    ws.on("close", () => {
      if (myRoom) {
        const peer = myRole === "host" ? myRoom.client : myRoom.host;
        send(peer, { t: "opponent", left: true });
        if (myRole === "host") {
          rooms.delete(myRoom.code);
          logger.info({ code: myRoom.code }, "room closed (host left)");
        } else if (myRoom.client === ws) {
          myRoom.client = null;
        }
      }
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

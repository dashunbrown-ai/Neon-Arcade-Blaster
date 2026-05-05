import { Router, type IRouter } from "express";
import { listOpenRooms } from "../lib/ws";

const router: IRouter = Router();

router.get("/rooms", (_req, res) => {
  res.json({ rooms: listOpenRooms() });
});

export default router;

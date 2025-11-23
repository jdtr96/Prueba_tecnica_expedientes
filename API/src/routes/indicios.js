import express from "express";
import {
  crearIndicio,
  actualizarIndicio,
  eliminarIndicio,
  obtenerIndicio,
  listarIndiciosPorExpediente
} from "../controllers/indicioController.js";

import { authenticateJWT } from "../middleware/auth.js";

const router = express.Router();

router.use(authenticateJWT);

router.get("/expediente/:expediente_id", listarIndiciosPorExpediente);
router.get("/:id", obtenerIndicio);
router.post("/", crearIndicio);
router.put("/:id", actualizarIndicio);
router.delete("/:id", eliminarIndicio);

export default router;

import express from "express";
import {
  crearEstado,
  actualizarEstado,
  eliminarEstado,
  obtenerEstado,
  listarEstados
} from "../controllers/estadosExpedienteController.js";

import { authenticateJWT } from "../middleware/auth.js";

const router = express.Router();

router.use(authenticateJWT);

router.get("/:id", obtenerEstado);
router.get("/", listarEstados);
router.post("/", crearEstado);
router.put("/:id", actualizarEstado);
router.delete("/:id", eliminarEstado);

export default router;

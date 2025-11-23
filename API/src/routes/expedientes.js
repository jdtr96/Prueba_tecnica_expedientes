import express from "express";

import {
  crearExpediente,
  actualizarExpediente,
//   eliminarExpediente,
  obtenerExpediente,
  listarExpedientes,
  filtrarExpedientes,
  actualizarEstadoExpediente
} from '../controllers/expedienteController.js';

import { authenticateJWT } from "../middleware/auth.js";

const router = express.Router();

router.use(authenticateJWT); // proteger rutas
// router.get("/", filtrarExpedientes); // /api/expedientes?estado_id=1&fecha_registro=2024-11-22
router.get("/:id", obtenerExpediente);
router.get('/', filtrarExpedientes);
router.post('/', crearExpediente);
router.put('/:id', actualizarExpediente);
// router.delete('/:id', eliminarExpediente);
router.get('/', listarExpedientes);
router.patch('/:id', actualizarEstadoExpediente);

// Filtros por fecha_registro y estado_id

export default router;
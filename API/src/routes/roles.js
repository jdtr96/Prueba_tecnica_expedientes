import express from "express";
import {
  crearRol,
  actualizarRol,
  eliminarRol,
  obtenerRol,
  listarRoles
} from "../controllers/rolController.js";

import { authenticateJWT } from "../middleware/auth.js";

const router = express.Router();

router.use(authenticateJWT);

router.get("/:id", obtenerRol);
router.get("/", listarRoles);
router.post("/", crearRol);
router.put("/:id", actualizarRol);
router.delete("/:id", eliminarRol);

export default router;

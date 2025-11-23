import express from "express";
import {
  crearUsuario,
  actualizarUsuario,
  eliminarUsuario,
  obtenerUsuario,
  listarUsuarios,
  asignarRol,
//   quitarRol
listarRolesUsuario

} from "../controllers/usuarioController.js";

import { authenticateJWT } from "../middleware/auth.js";

const router = express.Router();

router.use(authenticateJWT); // proteger todas las rutas

router.get("/:id", obtenerUsuario);
router.post("/", crearUsuario);
router.put("/:id", actualizarUsuario);
router.delete("/:id", eliminarUsuario);
router.get("/", listarUsuarios);
// Roles de usuario
router.post("/roles", asignarRol);
router.get("/roles/:id", listarRolesUsuario);
// router.delete("/:id/roles/:roleId", quitarRol);

export default router;

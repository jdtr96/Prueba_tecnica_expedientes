import { executeSP } from "../utils/spHelper.js";
import { sql } from "../db.js";

export async function crearRol(req, res) {
  const { nombre, descripcion } = req.body;

  try {
    const result = await executeSP("sp_crear_rol", [
      { name: "nombre", type: sql.VarChar(50), value: nombre },
      { name: "descripcion", type: sql.VarChar(255), value: descripcion }
    ]);

    return res.json({ message: "Rol creado", data: result.recordset });
  } catch (err) {
    console.error("crearRol:", err);
    return res.status(500).json({ message: "Error interno" });
  }
}

export async function listarRoles(req, res) {
  try {
    const result = await executeSP("sp_listar_roles");
    return res.json(result.recordset);
  } catch (err) {
    console.error("listarRoles:", err);
    return res.status(500).json({ message: "Error interno" });
  }
}

export async function obtenerRol(req, res) {
  try {
    const result = await executeSP("sp_obtener_rol_por_id", [
      { name: "id", type: sql.Int, value: parseInt(req.params.id) }
    ]);
    return res.json(result.recordset);
  } catch (err) {
    console.error("obtenerRol:", err);
    return res.status(500).json({ message: "Error interno" });
  }
}

export async function actualizarRol(req, res) {
  const { nombre, descripcion } = req.body;

  try {
    await executeSP("sp_actualizar_rol", [
      { name: "id", type: sql.Int, value: parseInt(req.params.id) },
      { name: "nombre", type: sql.VarChar(50), value: nombre },
      { name: "descripcion", type: sql.VarChar(255), value: descripcion }
    ]);

    return res.json({ message: "Rol actualizado" });
  } catch (err) {
    console.error("actualizarRol:", err);
    return res.status(500).json({ message: "Error interno" });
  }
}

export async function eliminarRol(req, res) {
  try {
    await executeSP("sp_eliminar_rol", [
      { name: "id", type: sql.Int, value: parseInt(req.params.id) }
    ]);

    return res.json({ message: "Rol eliminado" });
  } catch (err) {
    console.error("eliminarRol:", err);
    return res.status(500).json({ message: "Error interno" });
  }
}

import { executeSP } from "../utils/spHelper.js";
import { sql } from "../db.js";

export async function crearEstado(req, res) {
  const { nombre, descripcion } = req.body;

  try {
    const result = await executeSP("sp_crear_expediente_estado", [
      { name: "nombre", type: sql.VarChar(50), value: nombre },
      { name: "descripcion", type: sql.VarChar(255), value: descripcion }
    ]);

    return res.json({ message: "Estado creado", data: result.recordset });
  } catch (err) {
    console.error("crearEstado:", err);
    return res.status(500).json({ message: "Error interno" });
  }
}

export async function listarEstados(req, res) {
  try {
    const result = await executeSP("sp_listar_expediente_estados");
    return res.json(result.recordset);
  } catch (err) {
    console.error("listarEstados:", err);
    return res.status(500).json({ message: "Error interno" });
  }
}

export async function obtenerEstado(req, res) {
  try {
    const result = await executeSP("sp_obtener_expediente_estado_por_id", [
      { name: "id", type: sql.Int, value: parseInt(req.params.id) }
    ]);
    return res.json(result.recordset);
  } catch (err) {
    console.error("obtenerEstado:", err);
    return res.status(500).json({ message: "Error interno" });
  }
}

export async function actualizarEstado(req, res) {
  const { nombre, descripcion } = req.body;

  try {
    await executeSP("sp_actualizar_expediente_estado", [
      { name: "id", type: sql.Int, value: parseInt(req.params.id) },
      { name: "nombre", type: sql.VarChar(50), value: nombre },
      { name: "descripcion", type: sql.VarChar(255), value: descripcion }
    ]);

    return res.json({ message: "Estado actualizado" });
  } catch (err) {
    console.error("actualizarEstado:", err);
    return res.status(500).json({ message: "Error interno" });
  }
}

export async function eliminarEstado(req, res) {
  try {
    await executeSP("sp_eliminar_expediente_estado", [
      { name: "id", type: sql.Int, value: parseInt(req.params.id) }
    ]);

    return res.json({ message: "Estado eliminado" });
  } catch (err) {
    console.error("eliminarEstado:", err);
    return res.status(500).json({ message: "Error interno" });
  }
}
import { executeSP } from "../utils/spHelper.js";
import { sql } from "../db.js";

export async function crearIndicio(req, res) {
  const {
    descripcion,
    color,
    tamaño,
    peso,
    ubicacion,
    expediente_id,
    usuario_registro_id
  } = req.body;

  try {
    const result = await executeSP("sp_crear_indicio", [
      { name: "descripcion", type: sql.VARCHAR(255), value: descripcion },
      { name: "color", type: sql.VARCHAR(50), value: color },
      { name: "tamaño", type: sql.VARCHAR(50), value: tamaño },
      { name: "peso", type: sql.VARCHAR(50), value: peso },
      { name: "ubicacion", type: sql.VARCHAR(255), value: ubicacion },
      { name: "expediente_id", type: sql.Int, value: expediente_id },
      { name: "usuario_registro_id", type: sql.Int, value: usuario_registro_id }
    ]);

    return res.json({ message: "Indicio creado", data: result.recordset });
  } catch (err) {
    console.error("crearIndicio:", err);
    return res.status(500).json({ message: "Error interno" });
  }
}

export async function listarIndicios(req, res) {
  try {
    const result = await executeSP("sp_listar_indicios");
    return res.json(result.recordset);
  } catch (err) {
    console.error("listarIndicios:", err);
    return res.status(500).json({ message: "Error interno" });
  }
}

export async function listarIndiciosPorExpediente(req, res) {
  const expediente_id = parseInt(req.params.expediente_id);

  try {
    const result = await executeSP("sp_indicios_por_expediente", [
      { name: "expediente_id", type: sql.Int, value: expediente_id }
    ]);

    return res.json(result.recordset);
  } catch (err) {
    console.error("listarIndiciosPorExpediente:", err);
    return res.status(500).json({ message: "Error interno" });
  }
}

export async function obtenerIndicio(req, res) {
  const id = parseInt(req.params.id);

  try {
    const result = await executeSP("sp_obtener_indicio_por_id", [
      { name: "id", type: sql.Int, value: id }
    ]);

    return res.json(result.recordset);
  } catch (err) {
    console.error("obtenerIndicio:", err);
    return res.status(500).json({ message: "Error interno" });
  }
}

export async function actualizarIndicio(req, res) {
  const { descripcion, color, tamaño, peso, ubicacion } = req.body;

  try {
    await executeSP("sp_actualizar_indicio", [
      { name: "id", type: sql.Int, value: parseInt(req.params.id) },
      { name: "descripcion", type: sql.VARCHAR(255), value: descripcion },
      { name: "color", type: sql.VARCHAR(50), value: color },
      { name: "tamaño", type: sql.VARCHAR(50), value: tamaño },
      { name: "peso", type: sql.VARCHAR(50), value: peso },
      { name: "ubicacion", type: sql.VARCHAR(255), value: ubicacion }
    ]);

    return res.json({ message: "Indicio actualizado" });
  } catch (err) {
    console.error("actualizarIndicio:", err);
    return res.status(500).json({ message: "Error interno" });
  }
}

export async function eliminarIndicio(req, res) {
  try {
    await executeSP("sp_eliminar_indicio", [
      { name: "id", type: sql.Int, value: parseInt(req.params.id) }
    ]);

    return res.json({ message: "Indicio eliminado" });
  } catch (err) {
    console.error("eliminarIndicio:", err);
    return res.status(500).json({ message: "Error interno" });
  }
}

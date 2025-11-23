import { sql } from "../db.js";
import { executeSP } from "../utils/spHelper.js";

export async function crearExpediente(req, res) {
  const {
    numero_expediente,
    area,
    estado_id,
    fecha_apertura,
    fecha_cierre,
    justificacion,
    usuario_registro_id
  } = req.body;

  try {
    const result = await executeSP("sp_crear_expediente", [
      { name: "numero_expediente", type: sql.VarChar(50), value: numero_expediente },
      { name: "area", type: sql.VarChar(50), value: area },
      { name: "estado_id", type: sql.Int, value: estado_id },
      { name: "fecha_apertura", type: sql.DateTime, value: fecha_apertura },
      { name: "fecha_cierre", type: sql.DateTime, value: fecha_cierre },
      { name: "justificacion", type: sql.VarChar(500), value: justificacion },
      { name: "usuario_registro_id", type: sql.Int, value: usuario_registro_id }
    ]);

    return res.json({ message: "Expediente creado", data: result.recordset });
  } catch (err) {
    console.error("crearExpediente:", err);
    return res.status(500).json({ message: "Error interno" });
  }
}

export async function listarExpedientes(req, res) {
  try {
    const result = await executeSP("sp_listar_expedientes");
    return res.json(result.recordset);
  } catch (err) {
    console.error("listarExpedientes:", err);
    return res.status(500).json({ message: "Error interno" });
  }
}

export async function obtenerExpediente(req, res) {
  const id = parseInt(req.params.id);

  try {
    const result = await executeSP("sp_obtener_expediente", [
      { name: "id", type: sql.Int, value: id }
    ]);

    return res.json(result.recordset);
  } catch (err) {
    console.error("obtenerExpediente:", err);
    return res.status(500).json({ message: "Error interno" });
  }
}

export async function actualizarExpediente(req, res) {
  const {
    // numero_expediente,
    area,
    estado_id,
    fecha_apertura,
    fecha_cierre,
    justificacion
  } = req.body;

  try {
    await executeSP("sp_actualizar_expediente", [
      { name: "id", type: sql.Int ,value: parseInt(req.params.id) },
      // { name: "numero_expediente", type: sql.VarChar(50), value: numero_expediente },
      { name: "area", type: sql.VarChar(50), value: area },
      { name: "estado_id", type: sql.Int, value: estado_id },
      { name: "fecha_apertura", type: sql.DateTime, value: fecha_apertura },
      { name: "fecha_cierre", type: sql.DateTime, value: fecha_cierre },
      { name: "justificacion", type: sql.VarChar(500), value: justificacion }
    ]);

    return res.json({ message: "Expediente actualizado" });
  } catch (err) {
    console.error("actualizarExpediente:", err);
    return res.status(500).json({ message: "Error interno" });
  }
}

export async function actualizarEstadoExpediente(req, res) {
  const {
    estado_id,
    justificacion
  } = req.body;

  try {
    await executeSP("sp_actualizar_estado_expediente", [
      { name: "id", type: sql.Int ,value: parseInt(req.params.id) },
      { name: "estado_id", type: sql.Int, value: estado_id },
      { name: "justificacion", type: sql.VarChar(500), value: justificacion || null }
    ]);

    return res.json({ message: "Expediente actualizado" });
  } catch (err) {
    console.error("actualizarExpediente:", err);
    return res.status(500).json({ message: "Error interno" });
  }
}

// export async function eliminarExpediente(req, res) {
//   try {
//     await executeSP("sp_eliminar_expediente", [
//       { name: "id", type: sql.Int, value: parseInt(req.params.id) }
//     ]);

//     return res.json({ message: "Expediente eliminado" });
//   } catch (err) {
//     console.error("eliminarExpediente:", err);
//     return res.status(500).json({ message: "Error interno" });
//   }
// }

export async function filtrarExpedientes(req, res) {
  const { estado_id, fecha_registro } = req.query;

  try {
    const result = await executeSP("sp_filtrar_expedientes", [
      { name: "estado_id", type: sql.Int, value: estado_id || null },
      { name: "fecha_registro", type: sql.Date, value: fecha_registro || null }
    ]);

    return res.json(result.recordset);
  } catch (err) {
    console.error("filtrarExpedientes:", err);
    return res.status(500).json({ message: "Error interno" });
  }
}

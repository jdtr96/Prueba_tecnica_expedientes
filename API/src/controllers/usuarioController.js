import { executeSP } from "../utils/spHelper.js";
import { sql } from "../db.js";
import bcrypt from "bcrypt";

// Crear usuario
export async function crearUsuario(req, res) {
  const { username, password_hash, nombre, activo } = req.body;

  if (!username || !password_hash)
    return res.status(400).json({ message: "username y password requeridos" });

  try {
    const hash = await bcrypt.hash(password_hash, 10);

    const result = await executeSP("sp_crear_usuario", [
      { name: "username", type: sql.VarChar(50), value: username },
      { name: "password_hash", type: sql.VarChar(255), value: hash },
      { name: "nombre", type: sql.VarChar(100), value: nombre || null },
      { name: "activo", type: sql.Bit, value: activo ?? 1 }
    ]);

    return res.json({ message: "Usuario creado", data: result.recordset });
  } catch (err) {
    console.error("crearUsuario:", err);
    return res.status(500).json({ message: "Error interno" });
  }
}

// Obtener usuario por id
export async function obtenerUsuario(req, res) {
  try {
    const result = await executeSP("sp_obtener_usuario_por_id", [
      { name: "id", type: sql.Int, value: parseInt(req.params.id) }
    ]);
    return res.json(result.recordset || []);
  } catch (err) {
    console.error("obtenerUsuario:", err);
    return res.status(500).json({ message: "Error interno" });
  }
}

// Listar usuarios
export async function listarUsuarios(req, res) {
  try {
    const result = await executeSP("sp_listar_usuarios");
    return res.json(result.recordset || []);
  } catch (err) {
    console.error("listarUsuarios:", err);
    return res.status(500).json({ message: "Error interno" });
  }
}

// Actualizar usuario
export async function actualizarUsuario(req, res) {
  const { username, nombre, activo } = req.body;

  try {
    await executeSP("sp_actualizar_usuario", [
      { name: "id", type: sql.Int ,value: parseInt(req.params.id) },
      { name: "username", type: sql.VarChar(255), value: username },
      { name: "nombre", type: sql.VarChar(100), value: nombre },
      { name: "activo", type: sql.Bit, value: activo }
    ]);

    return res.json({ message: "Usuario actualizado" });
  } catch (err) {
    console.error("actualizarUsuario:", err);
    return res.status(500).json({ message: "Error interno" });
  }
}

// Cambiar password
export async function cambiarPassword(req, res) {
  const { password } = req.body;

  if (!password)
    return res.status(400).json({ message: "password requerido" });

  try {
    const hash = await bcrypt.hash(password, 10);

    await executeSP("sp_cambiar_password", [
      { name: "id", value: parseInt(req.params.id) },
      { name: "password_hash", value: hash }
    ]);

    return res.json({ message: "Password actualizado" });
  } catch (err) {
    console.error("cambiarPassword:", err);
    return res.status(500).json({ message: "Error interno" });
  }
}

// Eliminar usuario
export async function eliminarUsuario(req, res) {
  try {
    await executeSP("sp_eliminar_usuario", [
      { name: "id", value: parseInt(req.params.id) }
    ]);

    return res.json({ message: "Usuario eliminado" });
  } catch (err) {
    console.error("eliminarUsuario:", err);
    return res.status(500).json({ message: "Error interno" });
  }
}

// Asignar rol a usuario
export async function asignarRol(req, res) {
  const { user_id, role_id } = req.body;

  try {
    await executeSP("sp_asignar_rol_a_usuario", [
      { name: "user_id", type: sql.Int, value: user_id },
      { name: "role_id", type: sql.Int, value: role_id }
    ]);

    return res.json({ message: "Rol asignado" });
  } catch (err) {
    console.error("asignarRol:", err);
    return res.status(500).json({ message: "Error interno" });
  }
}

// Quitar Rol
export async function quitarRol(req, res) {
  const { user_id, role_id } = req.body;

  try {
    await executeSP("sp_eliminar_rol_de_usuario", [
      { name: "user_id", type: sql.Int, value: user_id },
      { name: "role_id", type: sql.Int, value: role_id }
    ]);

    return res.json({ message: "Rol eliminado" });
  } catch (err) {
    console.error("quitarRol:", err);
    return res.status(500).json({ message: "Error interno" });
  }
}

//Listar roles por usuario
export async function listarRolesUsuario(req, res) {
  const id = parseInt(req.params.id);

  try {
    const result = await executeSP("sp_roles_por_usuario", [
      { name: "user_id", type: sql.Int, value: id }
    ]);

    return res.json(result.recordset);
  } catch (err) {
    console.error("listarRolesUsuario:", err);
    return res.status(500).json({ message: "Error interno" });
  }
}
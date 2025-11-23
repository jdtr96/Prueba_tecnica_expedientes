import { executeSP } from "../utils/spHelper.js";
import { sql } from "../db.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import config from "../config.js";

export async function login(req, res) {
    
  const { username, password } = req.body;
  if (!username || !password) return res.status(400).json({ message: "username y password requeridos" });

  try {
    const result = await executeSP("sp_login_usuario", [{ name: "username", type: sql.VarChar(100), value: username }]);
    const userSet = result.recordsets[0]; 
    const rolesSet = result.recordsets[1]; 

    if (!userSet || userSet.length === 0) {
      return res.status(401).json({ message: "Usuario no encontrado o inactivo" });
    }

    const user = userSet[0];
    const passwordHash = user.password_hash || user.passwordHash || user.password;

    const valid = await bcrypt.compare(password, passwordHash);
    if (!valid) return res.status(401).json({ message: "Usuario o contraseña incorrectos" });

    const roles = (rolesSet || []).map(r => r.rol_nombre || r.nombre);

    const payload = { userId: user.user_id || user.id, username: user.username, roles };
    const token = jwt.sign(payload, config.jwtSecret, { expiresIn: config.jwtExpiresIn });

    return res.json({ token, user: { id: payload.userId, username: payload.username, roles } });
  } catch (err) {

    console.error(err);
    return res.status(500).json({ message: "Error en login" });
    
  }

}

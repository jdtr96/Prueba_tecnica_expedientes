export function authorizeRoles(...allowedRoles) {

  return (req, res, next) => {
    const roles = req.user?.roles || [];
    const has = roles.some(r => allowedRoles.includes(r));
    if (!has) return res.status(403).json({ message: "Acceso denegado" });
    next();
  };
  
}

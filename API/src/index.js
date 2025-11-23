import express from "express";
import cors from "cors";
import config from "./config.js";
import authRoutes from "./routes/auth.js";
import expedientesRoutes from "./routes/expedientes.js";
import usuariosRoutes from "./routes/usuarios.js";
import rolesRoutes from "./routes/roles.js";
import estadoRoutes from "./routes/estadoExpedientes.js";
import indiciosRoutes from "./routes/indicios.js";

const app = express();
app.use(cors());
app.use(express.json());

app.use("/api/auth", authRoutes);
app.use("/api/expedientes", expedientesRoutes);
app.use("/api/usuarios", usuariosRoutes);
app.use("/api/roles", rolesRoutes);
app.use("/api/estados", estadoRoutes);
app.use("/api/indicios", indiciosRoutes);

app.listen(config.port, () => {
  console.log(`Server listening on port ${config.port}`);
});
